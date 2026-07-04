import 'dart:io';

void main() async {
  final server = await HttpServer.bind(InternetAddress.loopbackIPv4, 8000);
  print('Server running on http://localhost:8000/');
  
  await for (HttpRequest request in server) {
    try {
      final path = request.uri.path == '/' ? '/index.html' : request.uri.path;
      final file = File('.$path');
      if (await file.exists()) {
        final contentType = _getContentType(path);
        request.response.headers.contentType = ContentType.parse(contentType);
        await file.openRead().pipe(request.response);
      } else {
        request.response.statusCode = HttpStatus.notFound;
        request.response.write('File not found: $path');
        await request.response.close();
      }
    } catch (e) {
      request.response.statusCode = HttpStatus.internalServerError;
      request.response.write('Error: $e');
      await request.response.close();
    }
  }
}

String _getContentType(String path) {
  if (path.endsWith('.html')) return 'text/html; charset=utf-8';
  if (path.endsWith('.css')) return 'text/css; charset=utf-8';
  if (path.endsWith('.js')) return 'application/javascript; charset=utf-8';
  return 'application/octet-stream';
}
