function parseOpus(filePath: string) {
	const file = Bun.file(filePath);	
	const bytes = await file.bytes();
	for (let i = 0; i < bytes.byteLength;) {	
		const numSegments = bytes[i + 26];
		const headSize = 27 + numSegments;
		
		let pageSize = headSize;
		let packetIndex = 0;
		let packetSize = 0;

		Buffer.from(bytes.buffer, i + 27, segmentCount).forEach((v, j, a) => {
			packetSize += v;
			
			if (v < 255 || v == 0) {
				packets.push(Buffer.from(bytes.buffer, i + headSize + packetIndex, packetSize));
				packetIndex += packetSize;
				packetSize = 0;
			}
	
			pageSize += v;
		});
		
		pages.push(Buffer.from(bytes.buffer, i, pageSize));
		i += pageSize;		
	}

}
