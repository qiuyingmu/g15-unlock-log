@echo -off
echo ##########################################
echo  CPU Undervolt : -50 mV  (Core IA domain)
echo  Change 0x13B below to adjust the amount.
echo ##########################################
setup_var.efi CpuSetup:0x43=0x0
setup_var.efi CpuSetup:0x135=0x1
setup_var.efi CpuSetup:0x138=0x0
setup_var.efi CpuSetup:0x13D=0x1
setup_var.efi CpuSetup:0x13B=0x32
setup_var.efi CpuSetup:0x13C=0x0
echo ---- verify ----
setup_var.efi CpuSetup:0x43
setup_var.efi CpuSetup:0x135
setup_var.efi CpuSetup:0x138
setup_var.efi CpuSetup:0x13D
setup_var.efi CpuSetup:0x13B
echo ##########################################
echo  Done. reset -s, then cold boot twice.
echo  To revert: setup_var.efi CpuSetup:0x13B=0x0
echo ##########################################
