// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'http_response.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
    'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#custom-getters-and-methods');

HttpResponse _$HttpResponseFromJson(Map<String, dynamic> json) {
  return _HttpResponse.fromJson(json);
}

/// @nodoc
mixin _$HttpResponse {
  bool get success => throw _privateConstructorUsedError;
  String get message => throw _privateConstructorUsedError;
  dynamic get data => throw _privateConstructorUsedError;
  int get statusCode => throw _privateConstructorUsedError;
  set statusCode(int value) => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $HttpResponseCopyWith<HttpResponse> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $HttpResponseCopyWith<$Res> {
  factory $HttpResponseCopyWith(
          HttpResponse value, $Res Function(HttpResponse) then) =
      _$HttpResponseCopyWithImpl<$Res, HttpResponse>;
  @useResult
  $Res call({bool success, String message, dynamic data, int statusCode});
}

/// @nodoc
class _$HttpResponseCopyWithImpl<$Res, $Val extends HttpResponse>
    implements $HttpResponseCopyWith<$Res> {
  _$HttpResponseCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? success = null,
    Object? message = null,
    Object? data = freezed,
    Object? statusCode = null,
  }) {
    return _then(_value.copyWith(
      success: null == success
          ? _value.success
          : success // ignore: cast_nullable_to_non_nullable
              as bool,
      message: null == message
          ? _value.message
          : message // ignore: cast_nullable_to_non_nullable
              as String,
      data: freezed == data
          ? _value.data
          : data // ignore: cast_nullable_to_non_nullable
              as dynamic,
      statusCode: null == statusCode
          ? _value.statusCode
          : statusCode // ignore: cast_nullable_to_non_nullable
              as int,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$_HttpResponseCopyWith<$Res>
    implements $HttpResponseCopyWith<$Res> {
  factory _$$_HttpResponseCopyWith(
          _$_HttpResponse value, $Res Function(_$_HttpResponse) then) =
      __$$_HttpResponseCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({bool success, String message, dynamic data, int statusCode});
}

/// @nodoc
class __$$_HttpResponseCopyWithImpl<$Res>
    extends _$HttpResponseCopyWithImpl<$Res, _$_HttpResponse>
    implements _$$_HttpResponseCopyWith<$Res> {
  __$$_HttpResponseCopyWithImpl(
      _$_HttpResponse _value, $Res Function(_$_HttpResponse) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? success = null,
    Object? message = null,
    Object? data = freezed,
    Object? statusCode = null,
  }) {
    return _then(_$_HttpResponse(
      success: null == success
          ? _value.success
          : success // ignore: cast_nullable_to_non_nullable
              as bool,
      message: null == message
          ? _value.message
          : message // ignore: cast_nullable_to_non_nullable
              as String,
      data: freezed == data
          ? _value.data
          : data // ignore: cast_nullable_to_non_nullable
              as dynamic,
      statusCode: null == statusCode
          ? _value.statusCode
          : statusCode // ignore: cast_nullable_to_non_nullable
              as int,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_HttpResponse with DiagnosticableTreeMixin implements _HttpResponse {
  _$_HttpResponse(
      {required this.success,
      required this.message,
      required this.data,
      this.statusCode = 0});

  factory _$_HttpResponse.fromJson(Map<String, dynamic> json) =>
      _$$_HttpResponseFromJson(json);

  @override
  final bool success;
  @override
  final String message;
  @override
  final dynamic data;
  @override
  @JsonKey()
  int statusCode;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'HttpResponse(success: $success, message: $message, data: $data, statusCode: $statusCode)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'HttpResponse'))
      ..add(DiagnosticsProperty('success', success))
      ..add(DiagnosticsProperty('message', message))
      ..add(DiagnosticsProperty('data', data))
      ..add(DiagnosticsProperty('statusCode', statusCode));
  }

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_HttpResponseCopyWith<_$_HttpResponse> get copyWith =>
      __$$_HttpResponseCopyWithImpl<_$_HttpResponse>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_HttpResponseToJson(
      this,
    );
  }
}

abstract class _HttpResponse implements HttpResponse {
  factory _HttpResponse(
      {required final bool success,
      required final String message,
      required final dynamic data,
      int statusCode}) = _$_HttpResponse;

  factory _HttpResponse.fromJson(Map<String, dynamic> json) =
      _$_HttpResponse.fromJson;

  @override
  bool get success;
  @override
  String get message;
  @override
  dynamic get data;
  @override
  int get statusCode;
  set statusCode(int value);
  @override
  @JsonKey(ignore: true)
  _$$_HttpResponseCopyWith<_$_HttpResponse> get copyWith =>
      throw _privateConstructorUsedError;
}
