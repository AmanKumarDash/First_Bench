export async function createBillPdf(bill, formatInr) {
  const canvas = document.createElement('canvas');
  canvas.width = 1240;
  canvas.height = 1754;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas rendering is unavailable.');

  const navy = '#09245d';
  const orange = '#ff6b0a';
  const muted = '#788195';
  const amount = (value) => formatInr.format(value);
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.textBaseline = 'alphabetic';
  context.fillStyle = navy;
  context.font = '800 48px Segoe UI, sans-serif';
  context.fillText('FIRST', 108, 132);
  const firstWidth = context.measureText('FIRST ').width;
  context.fillStyle = orange;
  context.fillText('BENCH', 108 + firstWidth, 132);
  context.fillStyle = muted;
  context.font = '700 17px Segoe UI, sans-serif';
  context.fillText('LEARN TODAY. LEAD TOMORROW.', 111, 166);
  context.fillStyle = orange;
  context.beginPath();
  context.arc(1120, 128, 40, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = '#ffffff';
  context.font = '800 31px Segoe UI, sans-serif';
  context.fillText('fb.', 1094, 139);
  context.fillStyle = navy;
  context.fillRect(106, 192, 1028, 4);

  context.fillStyle = muted;
  context.font = '700 17px Segoe UI, sans-serif';
  context.fillText('TEACHING FEE STATEMENT', 108, 264);
  context.fillStyle = navy;
  context.font = '700 41px Segoe UI, sans-serif';
  context.fillText('Class summary', 108, 316);
  context.textAlign = 'right';
  context.fillStyle = muted;
  context.font = '700 15px Segoe UI, sans-serif';
  context.fillText('ISSUED', 1132, 264);
  context.fillStyle = navy;
  context.font = '600 19px Segoe UI, sans-serif';
  context.fillText(bill.date, 1132, 296);
  context.textAlign = 'left';

  context.fillStyle = '#edf0f3';
  context.fillRect(108, 357, 1024, 2);
  context.fillStyle = muted;
  context.font = '700 15px Segoe UI, sans-serif';
  context.fillText('TUTOR', 108, 403);
  context.fillText('STUDENT', 650, 403);
  context.fillStyle = navy;
  context.font = '600 23px Segoe UI, sans-serif';
  context.fillText(bill.tutor, 108, 440, 490);
  context.fillText(bill.student, 650, 440, 482);
  context.fillStyle = '#edf0f3';
  context.fillRect(108, 471, 1024, 2);

  context.fillStyle = muted;
  context.font = '700 15px Segoe UI, sans-serif';
  context.fillText('DESCRIPTION', 108, 522);
  context.textAlign = 'right';
  context.fillText('AMOUNT', 1132, 522);
  context.textAlign = 'left';
  context.fillStyle = '#39455c';
  context.font = '400 20px Segoe UI, sans-serif';
  context.fillText('Fee per completed class', 108, 577);
  context.textAlign = 'right';
  context.fillText(amount(bill.fee), 1132, 577);
  context.textAlign = 'left';
  context.fillText('Number of completed classes', 108, 635);
  context.textAlign = 'right';
  context.fillText(new Intl.NumberFormat('en-IN').format(bill.classes), 1132, 635);
  context.textAlign = 'left';

  context.fillStyle = navy;
  context.fillRect(108, 684, 1024, 88);
  context.fillStyle = '#ffffff';
  context.font = '700 17px Segoe UI, sans-serif';
  context.fillText('TOTAL AMOUNT', 136, 738);
  context.textAlign = 'right';
  context.font = '700 30px Segoe UI, sans-serif';
  context.fillText(amount(bill.total), 1104, 742);
  context.textAlign = 'left';
  context.fillStyle = muted;
  context.font = '400 17px Segoe UI, sans-serif';
  context.fillText('Prepared using details entered by the bill preparer.', 108, 824);
  context.fillStyle = '#ba6640';
  context.font = '700 15px Segoe UI, sans-serif';
  context.fillText('NOT A TAX INVOICE OR PAYMENT RECEIPT', 108, 856);

  const imageBlob = await new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('The bill image could not be created.'));
    }, 'image/jpeg', 0.94);
  });
  const imageBytes = new Uint8Array(await imageBlob.arrayBuffer());
  const encoder = new TextEncoder();
  const contentBytes = encoder.encode('q 595 0 0 842 0 0 cm /Im0 Do Q');
  const objectParts = [
    [encoder.encode('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n')],
    [encoder.encode('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n')],
    [encoder.encode('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n')],
    [
      encoder.encode(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imageBytes.length} >>\nstream\n`),
      imageBytes,
      encoder.encode('\nendstream\nendobj\n'),
    ],
    [encoder.encode(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`), contentBytes, encoder.encode('\nendstream\nendobj\n')],
  ];
  const chunks = [encoder.encode('%PDF-1.4\n')];
  const offsets = [0];
  let length = chunks[0].length;
  objectParts.forEach((parts) => {
    offsets.push(length);
    parts.forEach((part) => {
      chunks.push(part);
      length += part.length;
    });
  });
  const xrefOffset = length;
  const xref = `xref\n0 ${offsets.length}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  chunks.push(encoder.encode(xref));
  return new Blob(chunks, { type: 'application/pdf' });
}
