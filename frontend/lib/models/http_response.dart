class HttpResponse {
  final bool success;
  final String message;
  final Object data;
  late int statusCode;

  HttpResponse(this.success, this.message, this.data);

  factory HttpResponse.fromJson(Map<String, dynamic> json) {
    return HttpResponse(json["success"], json["message"], json["data"]);
  }
}
