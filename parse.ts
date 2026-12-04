function parseOpus(filePath: string) {
	const file = Bun.file(filePath);	
	const bytes = await file.bytes();
	for (let i = 0; i < bytes.byteLength; i++) {
		
	}
}
