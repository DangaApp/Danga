import "package:freezed_annotation/freezed_annotation.dart";
import "package:flutter/foundation.dart";

part "http_response.freezed.dart";
part "http_response.g.dart";

@unfreezed
class HttpResponse with _$HttpResponse {
  factory HttpResponse(
      {required final bool success,
      required final String message,
      required final dynamic data,
      @Default(0) int statusCode}) = _HttpResponse;

  factory HttpResponse.fromJson(Map<String, Object?> json) =>
      _$HttpResponseFromJson(json);
}
