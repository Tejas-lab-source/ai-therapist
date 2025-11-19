from bleak import BleakClient, BleakScanner
import asyncio

async def main():
    print("Scanning for Neuphony...")
    devices = await BleakScanner.discover()

    device = None
    for d in devices:
        if d.name == "Neuphony":
            device = d
            break

    if not device:
        print("Neuphony not found!")
        return

    print("Found:", device.address)

    async with BleakClient(device.address) as client:
        print("Connected. Listing services...\n")

        for service in client.services:
            print(f"[SERVICE] {service.uuid}")
            for char in service.characteristics:
                print(f"  - [CHAR] {char.uuid} | properties={char.properties}")

asyncio.run(main())
