from bleak import BleakClient, BleakScanner
import asyncio

EEG_SERVICE_UUID = "7d7c7319-742f-4012-82d2-b585ea610038"
EEG_CHARACTERISTIC_UUID = "04f82299-1e15-443c-94cf-301cf260c2ca"
WRITE_CHARACTERISTIC_UUID = "bb608bbb-d995-4b26-bd86-7010a8a41228"

START_EEG = bytearray([0xA0])  # likely start command

async def main():
    devices = await BleakScanner.discover()
    device = next((d for d in devices if d.name=="Neuphony"), None)
    if not device:
        print("Neuphony not found!")
        return

    async with BleakClient(device.address) as client:
        print("Connected to Neuphony!")

        # Send start command
        await client.write_gatt_char(WRITE_CHARACTERISTIC_UUID, START_EEG)

        # Callback to handle EEG data
        def callback(sender, data):
            print("EEG Data:", list(data))

        # Subscribe to notifications
        await client.start_notify(EEG_CHARACTERISTIC_UUID, callback)

        print("Receiving EEG data...")
        while True:
            await asyncio.sleep(1)

asyncio.run(main())
