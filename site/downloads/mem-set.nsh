@echo -off
echo ##########################################
echo  G15 5511 : Gear1 + CL18-19-19-38 / tRFC460
echo ##########################################
setup_var.efi CpuSetup:0x135=0x1
setup_var.efi SaSetup:0x13B=0x1
setup_var.efi SaSetup:0x17D=0x0
setup_var.efi SaSetup:0x18A=0x1
setup_var.efi SaSetup:0x0E=0x18
setup_var.efi SaSetup:0x10=0x12
setup_var.efi SaSetup:0x16=0x13
setup_var.efi SaSetup:0x14=0x26
setup_var.efi SaSetup:0x15=0x0
setup_var.efi SaSetup:0x19=0xCC
setup_var.efi SaSetup:0x1A=0x01
echo ---- verify ----
setup_var.efi SaSetup:0x0E
setup_var.efi SaSetup:0x10
setup_var.efi SaSetup:0x14
setup_var.efi SaSetup:0x16
setup_var.efi SaSetup:0x19
echo ##########################################
echo  Done. Power off, then cold boot twice.
echo ##########################################
