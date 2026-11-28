control.onEvent(EventBusSource.MICROBIT_ID_IO_P13, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(3, 138)
})
function ByteSwitch_Color (led2: number, r: number, g: number, b: number) {
    let buf3 = pins.createBuffer(4)
buf3[0] = 32 + led2 * 4
    buf3[1] = b
    buf3[2] = g
    buf3[3] = r
    pins.i2cWriteBuffer(0x46, buf3)
}
control.onEvent(EventBusSource.MICROBIT_ID_IO_P16, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(4, 5)
})
function ByteSwitch_Init () {
    let buf = pins.createBuffer(2)
buf[0] = 25
    buf[1] = 0
    pins.i2cWriteBuffer(0x46, buf)
}
control.onEvent(EventBusSource.MICROBIT_ID_IO_P14, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(3, 5)
})
input.onButtonPressed(Button.A, function () {
    if (Busy == 0) {
        Busy = 1
        MoveServo(1, 5)
        MoveServo(2, 5)
        MoveServo(3, 5)
        MoveServo(4, 5)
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
control.onEvent(EventBusSource.MICROBIT_ID_IO_P9, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(1, 5)
})
function MoveServo (Servo: number, Angle: number) {
    ByteSwitch_Color(Servo - 1, 0, 0, 128)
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
    if (Angle == 138) {
        ByteSwitch_Color(Servo - 1, 255, 0, 0)
    } else {
        ByteSwitch_Color(Servo - 1, 0, 255, 0)
    }
    basic.pause(100)
}
control.onEvent(EventBusSource.MICROBIT_ID_IO_P15, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(4, 138)
})
input.onButtonPressed(Button.B, function () {
    if (Busy == 0) {
        Busy = 1
        MoveServo(1, 138)
        MoveServo(2, 138)
        MoveServo(3, 138)
        MoveServo(4, 138)
        basic.showIcon(IconNames.No)
        Busy = 0
    }
})
control.onEvent(EventBusSource.MICROBIT_ID_IO_P2, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(2, 138)
})
control.onEvent(EventBusSource.MICROBIT_ID_IO_P12, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(2, 5)
})
function ButtonControl (Servo: number, Angle: number) {
    if (Busy == 0) {
        Busy = 1
        MoveServo(Servo, Angle)
        Busy = 0
    }
}
control.onEvent(EventBusSource.MICROBIT_ID_IO_P1, EventBusValue.MICROBIT_PIN_EVT_FALL, function () {
    ButtonControl(1, 138)
})
let Busy = 0
let SwitchChange = 0
let SwitchStateOld = 0
let SwitchState = 0
rekabit.clearAllRgbPixels()
rekabit.setRgbBrightness(25)
rekabit.disableServo(ServoChannel.All)
Busy = 0
let ButtonPins = [
DigitalPin.P1,
DigitalPin.P9,
DigitalPin.P2,
DigitalPin.P12,
DigitalPin.P13,
DigitalPin.P14,
DigitalPin.P15,
DigitalPin.P16
]
for (let i = 0; i <= 7; i++) {
    pins.setPull(ButtonPins[i], PinPullMode.PullUp)
    pins.setEvents(ButtonPins[i], PinEventType.Edge)
}
basic.pause(200)
ByteSwitch_Init()
ByteSwitch_Brightness(0, 90)
ByteSwitch_Brightness(1, 90)
ByteSwitch_Brightness(2, 90)
ByteSwitch_Brightness(3, 90)
ByteSwitch_Color(0, 0, 0, 128)
ByteSwitch_Color(1, 0, 0, 128)
ByteSwitch_Color(2, 0, 0, 128)
ByteSwitch_Color(3, 0, 0, 128)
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
        for (let j = 0; j <= 3; j++) {
            let Mask = 1 << j
if ((SwitchChange & Mask) != 0) {
                Busy = 1
                if ((SwitchState & Mask) != 0) {
                    MoveServo(j + 1, 138)
                } else {
                    MoveServo(j + 1, 5)
                }
                SwitchStateOld = SwitchStateOld ^ Mask
Busy = 0
                break;
            }
        }
    }
    basic.pause(100)
})
