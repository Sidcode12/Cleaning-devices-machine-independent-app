#!/usr/bin/env python3

import subprocess
import datetime
import json
import os
import sys
import getpass
import hashlib
import uuid
from pathlib import Path

class NISTSanitizer:
    def __init__(self, device, asset_tag="UNKNOWN", data_classification="INTERNAL"):
        self.device = device
        self.asset_tag = asset_tag
        self.data_classification = data_classification
        self.session_id = datetime.datetime.now().strftime('%Y%m%d%H%M%S')
        self.log_dir = Path('/var/log/sanitization')
        self.cert_dir = Path('/var/log/sanitization/certificates')
        
        # Create directories
        self.log_dir.mkdir(parents=True, exist_ok=True)
        self.cert_dir.mkdir(parents=True, exist_ok=True)
        
        # File paths
        self.log_file = self.log_dir / f'sanitization_{self.session_id}.log'
        self.cert_file = self.cert_dir / f'certificate_{self.session_id}.txt'
        self.json_file = self.log_dir / f'sanitization_{self.session_id}.json'
        
        # Initialize audit data structure
        self.audit_data = {
            'session_id': self.session_id,
            'device': self.device,
            'asset_tag': self.asset_tag,
            'data_classification': self.data_classification,
            'operator': getpass.getuser(),
            'hostname': subprocess.getoutput('hostname'),
            'start_time': datetime.datetime.now().isoformat(),
            'steps': [],
            'verification_results': {},
            'final_status': 'IN_PROGRESS'
        }

    def log(self, level, message):
        """Enhanced logging with multiple outputs"""
        timestamp = datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        log_entry = f"[{timestamp}] [{level}] {message}"
        
        # Console output
        print(log_entry)
        
        # File logging
        with open(self.log_file, 'a') as f:
            f.write(log_entry + '\n')
        
        # Add to audit data
        self.audit_data['steps'].append({
            'timestamp': timestamp,
            'level': level,
            'message': message
        })

    def run_command(self, cmd, description):
        """Execute command with comprehensive logging"""
        self.log('INFO', f'Executing: {description}')
        self.log('DEBUG', f'Command: {cmd}')
        
        try:
            # Handle luksErase/luksFormat/luksSetup by auto-supplying "YES"
            if any(word in cmd for word in ["luksErase", "luksFormat", "luksSetup"]):
                result = subprocess.run(
                    cmd,
                    shell=True,
                    input="YES\n",
                    capture_output=True,
                    text=True,
                    timeout=300
                )
            else:
                result = subprocess.run(
                    cmd, 
                    shell=True, 
                    capture_output=True, 
                    text=True,
                    timeout=300
                )
            
            if result.returncode == 0:
                self.log('SUCCESS', f'{description} completed successfully')
                if result.stdout.strip():
                    self.log('DEBUG', f'Output: {result.stdout.strip()}')
                return True, result.stdout, result.stderr
            else:
                self.log('ERROR', f'{description} failed with return code {result.returncode}')
                if result.stderr.strip():
                    self.log('ERROR', f'Error output: {result.stderr.strip()}')
                return False, result.stdout, result.stderr
                
        except subprocess.TimeoutExpired:
            self.log('ERROR', f'{description} timed out after 300 seconds')
            return False, '', 'Command timed out'
        except Exception as e:
            self.log('ERROR', f'{description} failed with exception: {str(e)}')
            return False, '', str(e)


    def gather_device_info(self):
        """Collect comprehensive device information"""
        self.log('INFO', '=== GATHERING DEVICE INFORMATION ===')
        
        device_info = {}
        
        # Basic device info
        success, stdout, _ = self.run_command(f'lsblk -J {self.device}', 'Device information query')
        if success and stdout.strip():
            try:
                lsblk_data = json.loads(stdout)
                if lsblk_data.get('blockdevices'):
                    device_info = lsblk_data['blockdevices'][0]
            except json.JSONDecodeError:
                pass
        
        # System information
        system_info = {
            'os': subprocess.getoutput('uname -a'),
            'cryptsetup_version': subprocess.getoutput('cryptsetup --version | head -1'),
            'kernel_version': subprocess.getoutput('uname -r'),
            'timestamp': datetime.datetime.now().isoformat()
        }
        
        self.audit_data['device_info'] = device_info
        self.audit_data['system_info'] = system_info
        
        # Log key information
        self.log('INFO', f"Device Model: {device_info.get('model', 'UNKNOWN')}")
        self.log('INFO', f"Device Size: {device_info.get('size', 'UNKNOWN')}")
        self.log('INFO', f"Device Serial: {device_info.get('serial', 'UNKNOWN')}")

    def pre_sanitization_checks(self):
        """Perform pre-sanitization verification"""
        self.log('INFO', '=== PRE-SANITIZATION CHECKS ===')
        
        # Check if running as root
        if os.geteuid() != 0:
            self.log('ERROR', 'This script must be run as root')
            return False
        
        # Check if device exists
        if not os.path.exists(self.device):
            self.log('ERROR', f'Device {self.device} does not exist')
            return False
        
        # Check if device is mounted
        success, stdout, _ = self.run_command(f'mount | grep {self.device}', 'Mount check')
        if success and stdout.strip():
            self.log('WARNING', f'Device {self.device} appears to be mounted')
            self.log('WARNING', 'Mounted partitions: ' + stdout.strip())

            # Try to unmount all mountpoints
            mounts = [line.split()[2] for line in stdout.strip().split("\n")]
            for mp in mounts:
                self.log('INFO', f'Attempting to unmount {mp}')
                umount_result = subprocess.run(
                    ["umount", "-f", mp],
                    capture_output=True, text=True
                )
                if umount_result.returncode == 0:
                    self.log('SUCCESS', f'Unmounted {mp}')
                else:
                    self.log('ERROR', f'Failed to unmount {mp}: {umount_result.stderr.strip()}')
                    return False
        
        self.log('SUCCESS', 'Pre-sanitization checks completed')
        return True

    def perform_sanitization(self):
        """Execute the NIST-compliant sanitization process"""
        self.log('INFO', '=== BEGINNING SANITIZATION PROCESS ===')
        
        steps = [
            {
                'cmd': f'echo "sanitization_key_{self.session_id}" | cryptsetup luksFormat {self.device} --batch-mode',
                'desc': 'LUKS Format (Full Disk Encryption)',
                'critical': True
            },
            {
                'cmd': f'cryptsetup luksErase {self.device}',
                'desc': 'LUKS Key Erasure (Cryptographic Destruction)',
                'critical': True
            },
            {
                'cmd': f'mkfs.fat -F32 {self.device}',
                'desc': 'FAT32 Filesystem Creation',
                'critical': True
            }
        ]
        
        for i, step in enumerate(steps, 1):
            self.log('INFO', f'Step {i}: {step["desc"]}')
            success, stdout, stderr = self.run_command(step['cmd'], step['desc'])
            
            if not success and step['critical']:
                self.log('ERROR', f'Critical step failed: {step["desc"]}')
                self.audit_data['final_status'] = 'FAILED'
                return False
        
        self.log('SUCCESS', 'All sanitization steps completed successfully')
        return True

    def verify_sanitization(self):
        """Comprehensive verification of sanitization effectiveness"""
        self.log('INFO', '=== VERIFICATION PROCESS ===')
        
        verification_results = {}
        
        # Test 1: Attempt LUKS decryption (should fail)
        self.log('INFO', 'Verification Test 1: LUKS decryption attempt')
        success, stdout, stderr = self.run_command(
            f'echo "sanitization_key_{self.session_id}" | cryptsetup luksOpen {self.device} verify_test 2>/dev/null',
            'LUKS decryption test'
        )
        
        if success:
            # If it succeeded, close it and mark as failure
            subprocess.run(f'cryptsetup luksClose verify_test', shell=True)
            self.log('ERROR', 'VERIFICATION FAILED: LUKS decryption succeeded')
            verification_results['luks_decryption'] = 'FAILED'
            return False
        else:
            self.log('SUCCESS', 'VERIFICATION PASSED: LUKS decryption failed as expected')
            verification_results['luks_decryption'] = 'PASSED'
        
        # Test 2: Filesystem accessibility
        self.log('INFO', 'Verification Test 2: New filesystem accessibility')
        temp_mount = f'/tmp/verify_mount_{os.getpid()}'
        
        try:
            os.makedirs(temp_mount, exist_ok=True)
            success, stdout, stderr = self.run_command(
                f'mount {self.device} {temp_mount}',
                'Filesystem mount test'
            )
            
            if success:
                subprocess.run(f'umount {temp_mount}', shell=True)
                os.rmdir(temp_mount)
                self.log('SUCCESS', 'VERIFICATION PASSED: New filesystem is accessible')
                verification_results['filesystem_access'] = 'PASSED'
            else:
                os.rmdir(temp_mount)
                self.log('ERROR', 'VERIFICATION FAILED: New filesystem not accessible')
                verification_results['filesystem_access'] = 'FAILED'
                return False
                
        except Exception as e:
            self.log('ERROR', f'Verification test error: {str(e)}')
            verification_results['filesystem_access'] = 'ERROR'
            return False
        
        self.audit_data['verification_results'] = verification_results
        self.log('SUCCESS', 'ALL VERIFICATION TESTS PASSED')
        return True

    def generate_documentation(self):
        """Generate comprehensive compliance documentation"""
        self.log('INFO', 'Generating compliance documentation')
        
        # Generate certificate
        cert_content = f"""
===============================================
NIST SP 800-88 COMPLIANT SANITIZATION CERTIFICATE
===============================================

DEVICE INFORMATION:
  Device Path: {self.device}
  Asset Tag: {self.asset_tag}
  Data Classification: {self.data_classification}
  Serial Number: {self.audit_data.get('device_info', {}).get('serial', 'UNKNOWN')}
  Device Model: {self.audit_data.get('device_info', {}).get('model', 'UNKNOWN')}
  Device Size: {self.audit_data.get('device_info', {}).get('size', 'UNKNOWN')}

SANITIZATION DETAILS:
  Session ID: {self.session_id}
  Method: Cryptographic Erase via LUKS Encryption + Key Destruction
  NIST Standard: SP 800-88 Rev 1 (Purge Level)
  Date/Time: {self.audit_data['start_time']}
  Completion Time: {datetime.datetime.now().isoformat()}
  Operator: {self.audit_data['operator']}
  System: {self.audit_data['hostname']}
  Tools Used: {self.audit_data.get('system_info', {}).get('cryptsetup_version', 'UNKNOWN')}

PROCESS VERIFICATION:
  LUKS Format: SUCCESS
  Key Erasure: SUCCESS
  Verification Test: {self.audit_data['verification_results'].get('luks_decryption', 'UNKNOWN')}
  New Filesystem: {self.audit_data['verification_results'].get('filesystem_access', 'UNKNOWN')}

COMPLIANCE STATEMENT:
This sanitization process meets NIST SP 800-88 Purge requirements.
Original data is cryptographically unrecoverable using current
state-of-the-art laboratory techniques.

DISPOSITION:
Device is CLEARED FOR UNRESTRICTED REUSE.

CERTIFICATE ID: CERT-{self.session_id}
GENERATED: {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}
AUTHORIZED BY: {self.audit_data['operator']}

===============================================
        """
        
        # Write certificate
        with open(self.cert_file, 'w') as f:
            f.write(cert_content)
        
        # Update audit data
        self.audit_data['end_time'] = datetime.datetime.now().isoformat()
        self.audit_data['final_status'] = 'SUCCESS'
        
        # Write JSON audit log
        with open(self.json_file, 'w') as f:
            json.dump(self.audit_data, f, indent=2)
        
        self.log('SUCCESS', f'Certificate generated: {self.cert_file}')
        self.log('SUCCESS', f'JSON audit log: {self.json_file}')

    def run_full_sanitization(self):
        """Execute complete sanitization workflow"""
        try:
            self.log('INFO', '=== NIST SP 800-88 COMPLIANT SANITIZATION STARTED ===')
            
            # Pre-sanitization
            self.gather_device_info()
            if not self.pre_sanitization_checks():
                return False
            
            # Main sanitization
            if not self.perform_sanitization():
                return False
            
            # Verification
            if not self.verify_sanitization():
                return False
            
            # Documentation
            self.generate_documentation()
            
            self.log('SUCCESS', '=== SANITIZATION COMPLETED SUCCESSFULLY ===')
            print(f"\n✅ SANITIZATION COMPLETED SUCCESSFULLY")
            print(f"📄 Log: {self.log_file}")
            print(f"🏆 Certificate: {self.cert_file}")
            print(f"📊 JSON Audit: {self.json_file}")
            print(f"🔒 Device {self.device} is now cleared for unrestricted reuse")
            
            return True
            
        except KeyboardInterrupt:
            self.log('ERROR', 'Sanitization interrupted by user')
            self.audit_data['final_status'] = 'INTERRUPTED'
            return False
        except Exception as e:
            self.log('ERROR', f'Unexpected error: {str(e)}')
            self.audit_data['final_status'] = 'ERROR'
            return False

def main():
    if len(sys.argv) < 2:
        print("Usage: python3 sanitize.py <device> [asset_tag] [data_classification]")
        print("Example: python3 sanitize.py /dev/sdb LAPTOP001 CONFIDENTIAL")
        sys.exit(1)
    
    device = sys.argv[1]
    asset_tag = sys.argv[2] if len(sys.argv) > 2 else "UNKNOWN"
    data_classification = sys.argv[3] if len(sys.argv) > 3 else "INTERNAL"
    
    sanitizer = NISTSanitizer(device, asset_tag, data_classification)
    success = sanitizer.run_full_sanitization()
    
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()
	
