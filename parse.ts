function parseOpus(filePath: string) {
	const file = Bun.file(filePath);	
	const bytes = await foo.bytes();
	const toc = bytes[0];	
	const config = toc >> 3;
}
