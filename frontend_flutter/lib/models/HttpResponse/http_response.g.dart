// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'http_response.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_$_HttpResponse _$$_HttpResponseFromJson(Map<String, dynamic> json) =>
    _$_HttpResponse(
      success: json['success'] as bool,
      message: json['message'] as String,
      data: json['data'],
      statusCode: json['statusCode'] as int? ?? 0,
    );

Map<String, dynamic> _$$_HttpResponseToJson(_$_HttpResponse instance) =>
    <String, dynamic>{
      'success': instance.success,
      'message': instance.message,
      'data': instance.data,
      'statusCode': instance.statusCode,
    };
