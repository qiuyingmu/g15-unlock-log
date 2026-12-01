@echo -off
echo ##########################################
echo  Unlock CPU undervolting (one-time)
echo ##########################################
setup_var.efi CpuSetup:0x43=0x0
setup_var.efi CpuSetup:0xDF=0x0
setup_var.efi CpuSetup:0x135=0x1
echo ---- verify ----
setup_var.efi CpuSetup:0x43
setup_var.efi CpuSetup:0xDF
setup_var.efi CpuSetup:0x135
echo ##########################################
echo  All three should read 0 / 0 / 1
echo  Reset -s, cold boot twice, then use ThrottleStop
echo ##########################################
