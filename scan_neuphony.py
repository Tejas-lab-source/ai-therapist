from bleak import BleakScanner
import asyncio

async def main():
    print("Scanning for Neuphony EEG...")
    devices = await BleakScanner.discover()
    for d in devices:
        print(d)

asyncio.run(main())
