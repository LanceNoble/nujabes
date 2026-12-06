function parseOpus(filePath: string) {
	const file = Bun.file(filePath);	
	const bytes = await file.bytes();
	for (let i = 0; i < bytes.byteLength;) {	
		const numSegments = bytes[i + 26];
		const headSize = 27 + numSegments;
		
		let pageSize = headSize;
		
	}
}
