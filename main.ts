function ByteSwitch_Color (led2: number, r: number, g: number, b: number) {
    let buf3 = pins.createBuffer(4)
buf3[0] = 32 + led2 * 4
    buf3[1] = b
    buf3[2] = g
    buf3[3] = r
    pins.i2cWriteBuffer(0x46, buf3)
}
function ByteSwitch_Init () {
    let buf = pins.createBuffer(2)
buf[0] = 25
    buf[1] = 0
    pins.i2cWriteBuffer(0x46, buf)
}
input.onButtonPressed(Button.A, function () {
    if (Busy == 0) {
        Busy = 1
        ByteSwitch_Color(0, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S1, 5)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.S1)
        ByteSwitch_Color(0, 0, 255, 0)
        basic.pause(100)
        ByteSwitch_Color(1, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S2, 5)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.S2)
        ByteSwitch_Color(1, 0, 255, 0)
        basic.pause(100)
        ByteSwitch_Color(2, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S3, 5)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.S3)
        ByteSwitch_Color(2, 0, 255, 0)
        basic.pause(100)
        ByteSwitch_Color(3, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S4, 5)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.All)
        ByteSwitch_Color(3, 0, 255, 0)
        basic.pause(100)
        basic.showIcon(IconNames.Yes)
        Busy = 0
    }
})
function ByteSwitch_Read (sw: number) {
    pins.i2cWriteNumber(
    70,
    96 + sw,
    NumberFormat.UInt8BE,
    true
    )
    return pins.i2cReadNumber(70, NumberFormat.UInt8BE, false)
}
function ByteSwitch_Brightness (led2: number, brightness: number) {
    let buf2 = pins.createBuffer(2)
buf2[0] = 16 + led2
    buf2[1] = brightness
    pins.i2cWriteBuffer(0x46, buf2)
}
function MoveServo (Servo: number, Angle: number) {
    ByteSwitch_Color(Servo - 1, 255, 128, 0)
    if (Servo == 1) {
        rekabit.setServoPosition(ServoChannel.S1, Angle)
    } else if (Servo == 2) {
        rekabit.setServoPosition(ServoChannel.S2, Angle)
    } else if (Servo == 3) {
        rekabit.setServoPosition(ServoChannel.S3, Angle)
    } else if (Servo == 4) {
        rekabit.setServoPosition(ServoChannel.S4, Angle)
    }
    basic.pause(600)
    rekabit.disableServo(ServoChannel.All)
    if (Angle == 140) {
        ByteSwitch_Color(Servo - 1, 255, 0, 0)
    } else {
        ByteSwitch_Color(Servo - 1, 0, 255, 0)
    }
    basic.pause(100)
}
input.onButtonPressed(Button.B, function () {
    if (Busy == 0) {
        Busy = 1
        ByteSwitch_Color(0, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S1, 140)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.S1)
        ByteSwitch_Color(0, 255, 0, 0)
        basic.pause(100)
        ByteSwitch_Color(1, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S2, 140)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.S2)
        ByteSwitch_Color(1, 255, 0, 0)
        basic.pause(100)
        ByteSwitch_Color(2, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S3, 140)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.S3)
        ByteSwitch_Color(2, 255, 0, 0)
        basic.pause(100)
        ByteSwitch_Color(3, 255, 128, 0)
        rekabit.setServoPosition(ServoChannel.S4, 140)
        basic.pause(600)
        rekabit.disableServo(ServoChannel.All)
        ByteSwitch_Color(3, 255, 0, 0)
        basic.pause(100)
        basic.showIcon(IconNames.No)
        Busy = 0
    }
})
let Busy = 0
let SwitchChange = 0
let SwitchStateOld = 0
let SwitchState = 0
rekabit.clearAllRgbPixels()
rekabit.setRgbBrightness(25)
rekabit.disableServo(ServoChannel.All)
Busy = 0
basic.pause(200)
ByteSwitch_Init()
ByteSwitch_Brightness(0, 25)
ByteSwitch_Brightness(1, 25)
ByteSwitch_Brightness(2, 25)
ByteSwitch_Brightness(3, 25)
ByteSwitch_Color(0, 255, 128, 0)
ByteSwitch_Color(1, 255, 128, 0)
ByteSwitch_Color(2, 255, 128, 0)
ByteSwitch_Color(3, 255, 128, 0)
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    rekabit.setAllRgbPixelsColor(0x00ff00)
    basic.pause(1000)
    rekabit.setRgbPixelColor(0, 0xff0000)
    basic.pause(1000)
    rekabit.setRgbPixelColor(1, 0xff0000)
    basic.pause(1000)
    rekabit.setRgbPixelColor(0, 0x00ff00)
    basic.pause(1000)
})
basic.forever(function () {
    pins.i2cWriteNumber(
    70,
    0,
    NumberFormat.UInt8BE,
    true
    )
    SwitchState = pins.i2cReadNumber(70, NumberFormat.UInt8BE, false)
    SwitchChange = SwitchState ^ SwitchStateOld
if (Busy == 0) {
        for (let i = 0; i <= 3; i++) {
            let Mask = 1 << i
if ((SwitchChange & Mask) != 0) {
                Busy = 1
                if ((SwitchState & Mask) != 0) {
                    MoveServo(i + 1, 140)
                } else {
                    MoveServo(i + 1, 5)
                }
                SwitchStateOld = SwitchStateOld ^ Mask
Busy = 0
                break;
            }
        }
    }
    basic.pause(100)
})
