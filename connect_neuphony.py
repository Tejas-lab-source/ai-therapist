from bleak import BleakClient, BleakScanner
import asyncio

# Neuphony EEG Service UUIDs (standard for most Neuphony devices)
EEG_SERVICE_UUID = "0000ffe0-0000-1000-8000-00805f9b34fb"
EEG_CHARACTERISTIC_UUID = "0000ffe1-0000-1000-8000-00805f9b34fb"

async def main():
    print("Scanning for Neuphony...")
    devices = await BleakScanner.discover()

    target_device = None
    for d in devices:
        if d.name == "Neuphony":
            target_device = d
            break

    if target_device is None:
        print("Neuphony not found!")
        return

    print(f"Found Neuphony: {target_device.address}")

    async with BleakClient(target_device.address) as client:
        print("Connected to Neuphony!")

        # Callback for incoming EEG data
        def callback(sender, data):
            print("EEG Data:", list(data))

        print("Starting EEG notifications...")
        await client.start_notify(EEG_CHARACTERISTIC_UUID, callback)

        print("Now receiving EEG data... Press Ctrl + C to stop.")
        while True:
            await asyncio.sleep(1)

asyncio.run(main())
