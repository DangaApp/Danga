// coverage:ignore-file
// GENERATED CODE - DO NOT MODIFY BY HAND
// ignore_for_file: type=lint
// ignore_for_file: unused_element, deprecated_member_use, deprecated_member_use_from_same_package, use_function_type_syntax_for_parameters, unnecessary_const, avoid_init_to_null, invalid_override_different_default_values_named, prefer_expression_function_bodies, annotate_overrides, invalid_annotation_target, unnecessary_question_mark

part of 'MangaTitle.dart';

// **************************************************************************
// FreezedGenerator
// **************************************************************************

T _$identity<T>(T value) => value;

final _privateConstructorUsedError = UnsupportedError(
    'It seems like you constructed your class using `MyClass._()`. This constructor is only meant to be used by freezed and you are not supposed to need it nor use it.\nPlease check the documentation here for more information: https://github.com/rrousselGit/freezed#custom-getters-and-methods');

MangaTitle _$MangaTitleFromJson(Map<String, dynamic> json) {
  return _MangaTitle.fromJson(json);
}

/// @nodoc
mixin _$MangaTitle {
  List<Title> get titles => throw _privateConstructorUsedError;
  int get totalResults => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $MangaTitleCopyWith<MangaTitle> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $MangaTitleCopyWith<$Res> {
  factory $MangaTitleCopyWith(
          MangaTitle value, $Res Function(MangaTitle) then) =
      _$MangaTitleCopyWithImpl<$Res, MangaTitle>;
  @useResult
  $Res call({List<Title> titles, int totalResults});
}

/// @nodoc
class _$MangaTitleCopyWithImpl<$Res, $Val extends MangaTitle>
    implements $MangaTitleCopyWith<$Res> {
  _$MangaTitleCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? titles = null,
    Object? totalResults = null,
  }) {
    return _then(_value.copyWith(
      titles: null == titles
          ? _value.titles
          : titles // ignore: cast_nullable_to_non_nullable
              as List<Title>,
      totalResults: null == totalResults
          ? _value.totalResults
          : totalResults // ignore: cast_nullable_to_non_nullable
              as int,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$_MangaTitleCopyWith<$Res>
    implements $MangaTitleCopyWith<$Res> {
  factory _$$_MangaTitleCopyWith(
          _$_MangaTitle value, $Res Function(_$_MangaTitle) then) =
      __$$_MangaTitleCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({List<Title> titles, int totalResults});
}

/// @nodoc
class __$$_MangaTitleCopyWithImpl<$Res>
    extends _$MangaTitleCopyWithImpl<$Res, _$_MangaTitle>
    implements _$$_MangaTitleCopyWith<$Res> {
  __$$_MangaTitleCopyWithImpl(
      _$_MangaTitle _value, $Res Function(_$_MangaTitle) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? titles = null,
    Object? totalResults = null,
  }) {
    return _then(_$_MangaTitle(
      titles: null == titles
          ? _value._titles
          : titles // ignore: cast_nullable_to_non_nullable
              as List<Title>,
      totalResults: null == totalResults
          ? _value.totalResults
          : totalResults // ignore: cast_nullable_to_non_nullable
              as int,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_MangaTitle with DiagnosticableTreeMixin implements _MangaTitle {
  const _$_MangaTitle(
      {required final List<Title> titles, required this.totalResults})
      : _titles = titles;

  factory _$_MangaTitle.fromJson(Map<String, dynamic> json) =>
      _$$_MangaTitleFromJson(json);

  final List<Title> _titles;
  @override
  List<Title> get titles {
    if (_titles is EqualUnmodifiableListView) return _titles;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_titles);
  }

  @override
  final int totalResults;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'MangaTitle(titles: $titles, totalResults: $totalResults)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'MangaTitle'))
      ..add(DiagnosticsProperty('titles', titles))
      ..add(DiagnosticsProperty('totalResults', totalResults));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_MangaTitle &&
            const DeepCollectionEquality().equals(other._titles, _titles) &&
            (identical(other.totalResults, totalResults) ||
                other.totalResults == totalResults));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hash(
      runtimeType, const DeepCollectionEquality().hash(_titles), totalResults);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_MangaTitleCopyWith<_$_MangaTitle> get copyWith =>
      __$$_MangaTitleCopyWithImpl<_$_MangaTitle>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_MangaTitleToJson(
      this,
    );
  }
}

abstract class _MangaTitle implements MangaTitle {
  const factory _MangaTitle(
      {required final List<Title> titles,
      required final int totalResults}) = _$_MangaTitle;

  factory _MangaTitle.fromJson(Map<String, dynamic> json) =
      _$_MangaTitle.fromJson;

  @override
  List<Title> get titles;
  @override
  int get totalResults;
  @override
  @JsonKey(ignore: true)
  _$$_MangaTitleCopyWith<_$_MangaTitle> get copyWith =>
      throw _privateConstructorUsedError;
}

Title _$TitleFromJson(Map<String, dynamic> json) {
  return _Title.fromJson(json);
}

/// @nodoc
mixin _$Title {
  bool get ready => throw _privateConstructorUsedError;
  String get id => throw _privateConstructorUsedError;
  String get title => throw _privateConstructorUsedError;
  List<String> get altTitles => throw _privateConstructorUsedError;
  List<Artist> get authors => throw _privateConstructorUsedError;
  List<Artist> get artists => throw _privateConstructorUsedError;
  String get contentRating => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  String get description => throw _privateConstructorUsedError;
  bool get isLocked => throw _privateConstructorUsedError;
  String get lastChapter => throw _privateConstructorUsedError;
  String get lastVolume => throw _privateConstructorUsedError;
  List<Localized> get localizedAltTitles => throw _privateConstructorUsedError;
  Localized get localizedDescription => throw _privateConstructorUsedError;
  Localized get localizedTitle => throw _privateConstructorUsedError;
  String get originalLanguage => throw _privateConstructorUsedError;
  String get publicationDemographic => throw _privateConstructorUsedError;
  String get state => throw _privateConstructorUsedError;
  String get status => throw _privateConstructorUsedError;
  List<Tag> get tags => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;
  int get version => throw _privateConstructorUsedError;
  int get year => throw _privateConstructorUsedError;
  MainCover get mainCover => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $TitleCopyWith<Title> get copyWith => throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $TitleCopyWith<$Res> {
  factory $TitleCopyWith(Title value, $Res Function(Title) then) =
      _$TitleCopyWithImpl<$Res, Title>;
  @useResult
  $Res call(
      {bool ready,
      String id,
      String title,
      List<String> altTitles,
      List<Artist> authors,
      List<Artist> artists,
      String contentRating,
      DateTime createdAt,
      String description,
      bool isLocked,
      String lastChapter,
      String lastVolume,
      List<Localized> localizedAltTitles,
      Localized localizedDescription,
      Localized localizedTitle,
      String originalLanguage,
      String publicationDemographic,
      String state,
      String status,
      List<Tag> tags,
      DateTime updatedAt,
      int version,
      int year,
      MainCover mainCover});

  $LocalizedCopyWith<$Res> get localizedDescription;
  $LocalizedCopyWith<$Res> get localizedTitle;
  $MainCoverCopyWith<$Res> get mainCover;
}

/// @nodoc
class _$TitleCopyWithImpl<$Res, $Val extends Title>
    implements $TitleCopyWith<$Res> {
  _$TitleCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? ready = null,
    Object? id = null,
    Object? title = null,
    Object? altTitles = null,
    Object? authors = null,
    Object? artists = null,
    Object? contentRating = null,
    Object? createdAt = null,
    Object? description = null,
    Object? isLocked = null,
    Object? lastChapter = null,
    Object? lastVolume = null,
    Object? localizedAltTitles = null,
    Object? localizedDescription = null,
    Object? localizedTitle = null,
    Object? originalLanguage = null,
    Object? publicationDemographic = null,
    Object? state = null,
    Object? status = null,
    Object? tags = null,
    Object? updatedAt = null,
    Object? version = null,
    Object? year = null,
    Object? mainCover = null,
  }) {
    return _then(_value.copyWith(
      ready: null == ready
          ? _value.ready
          : ready // ignore: cast_nullable_to_non_nullable
              as bool,
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      title: null == title
          ? _value.title
          : title // ignore: cast_nullable_to_non_nullable
              as String,
      altTitles: null == altTitles
          ? _value.altTitles
          : altTitles // ignore: cast_nullable_to_non_nullable
              as List<String>,
      authors: null == authors
          ? _value.authors
          : authors // ignore: cast_nullable_to_non_nullable
              as List<Artist>,
      artists: null == artists
          ? _value.artists
          : artists // ignore: cast_nullable_to_non_nullable
              as List<Artist>,
      contentRating: null == contentRating
          ? _value.contentRating
          : contentRating // ignore: cast_nullable_to_non_nullable
              as String,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      description: null == description
          ? _value.description
          : description // ignore: cast_nullable_to_non_nullable
              as String,
      isLocked: null == isLocked
          ? _value.isLocked
          : isLocked // ignore: cast_nullable_to_non_nullable
              as bool,
      lastChapter: null == lastChapter
          ? _value.lastChapter
          : lastChapter // ignore: cast_nullable_to_non_nullable
              as String,
      lastVolume: null == lastVolume
          ? _value.lastVolume
          : lastVolume // ignore: cast_nullable_to_non_nullable
              as String,
      localizedAltTitles: null == localizedAltTitles
          ? _value.localizedAltTitles
          : localizedAltTitles // ignore: cast_nullable_to_non_nullable
              as List<Localized>,
      localizedDescription: null == localizedDescription
          ? _value.localizedDescription
          : localizedDescription // ignore: cast_nullable_to_non_nullable
              as Localized,
      localizedTitle: null == localizedTitle
          ? _value.localizedTitle
          : localizedTitle // ignore: cast_nullable_to_non_nullable
              as Localized,
      originalLanguage: null == originalLanguage
          ? _value.originalLanguage
          : originalLanguage // ignore: cast_nullable_to_non_nullable
              as String,
      publicationDemographic: null == publicationDemographic
          ? _value.publicationDemographic
          : publicationDemographic // ignore: cast_nullable_to_non_nullable
              as String,
      state: null == state
          ? _value.state
          : state // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _value.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      tags: null == tags
          ? _value.tags
          : tags // ignore: cast_nullable_to_non_nullable
              as List<Tag>,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      version: null == version
          ? _value.version
          : version // ignore: cast_nullable_to_non_nullable
              as int,
      year: null == year
          ? _value.year
          : year // ignore: cast_nullable_to_non_nullable
              as int,
      mainCover: null == mainCover
          ? _value.mainCover
          : mainCover // ignore: cast_nullable_to_non_nullable
              as MainCover,
    ) as $Val);
  }

  @override
  @pragma('vm:prefer-inline')
  $LocalizedCopyWith<$Res> get localizedDescription {
    return $LocalizedCopyWith<$Res>(_value.localizedDescription, (value) {
      return _then(_value.copyWith(localizedDescription: value) as $Val);
    });
  }

  @override
  @pragma('vm:prefer-inline')
  $LocalizedCopyWith<$Res> get localizedTitle {
    return $LocalizedCopyWith<$Res>(_value.localizedTitle, (value) {
      return _then(_value.copyWith(localizedTitle: value) as $Val);
    });
  }

  @override
  @pragma('vm:prefer-inline')
  $MainCoverCopyWith<$Res> get mainCover {
    return $MainCoverCopyWith<$Res>(_value.mainCover, (value) {
      return _then(_value.copyWith(mainCover: value) as $Val);
    });
  }
}

/// @nodoc
abstract class _$$_TitleCopyWith<$Res> implements $TitleCopyWith<$Res> {
  factory _$$_TitleCopyWith(_$_Title value, $Res Function(_$_Title) then) =
      __$$_TitleCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {bool ready,
      String id,
      String title,
      List<String> altTitles,
      List<Artist> authors,
      List<Artist> artists,
      String contentRating,
      DateTime createdAt,
      String description,
      bool isLocked,
      String lastChapter,
      String lastVolume,
      List<Localized> localizedAltTitles,
      Localized localizedDescription,
      Localized localizedTitle,
      String originalLanguage,
      String publicationDemographic,
      String state,
      String status,
      List<Tag> tags,
      DateTime updatedAt,
      int version,
      int year,
      MainCover mainCover});

  @override
  $LocalizedCopyWith<$Res> get localizedDescription;
  @override
  $LocalizedCopyWith<$Res> get localizedTitle;
  @override
  $MainCoverCopyWith<$Res> get mainCover;
}

/// @nodoc
class __$$_TitleCopyWithImpl<$Res> extends _$TitleCopyWithImpl<$Res, _$_Title>
    implements _$$_TitleCopyWith<$Res> {
  __$$_TitleCopyWithImpl(_$_Title _value, $Res Function(_$_Title) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? ready = null,
    Object? id = null,
    Object? title = null,
    Object? altTitles = null,
    Object? authors = null,
    Object? artists = null,
    Object? contentRating = null,
    Object? createdAt = null,
    Object? description = null,
    Object? isLocked = null,
    Object? lastChapter = null,
    Object? lastVolume = null,
    Object? localizedAltTitles = null,
    Object? localizedDescription = null,
    Object? localizedTitle = null,
    Object? originalLanguage = null,
    Object? publicationDemographic = null,
    Object? state = null,
    Object? status = null,
    Object? tags = null,
    Object? updatedAt = null,
    Object? version = null,
    Object? year = null,
    Object? mainCover = null,
  }) {
    return _then(_$_Title(
      ready: null == ready
          ? _value.ready
          : ready // ignore: cast_nullable_to_non_nullable
              as bool,
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      title: null == title
          ? _value.title
          : title // ignore: cast_nullable_to_non_nullable
              as String,
      altTitles: null == altTitles
          ? _value._altTitles
          : altTitles // ignore: cast_nullable_to_non_nullable
              as List<String>,
      authors: null == authors
          ? _value._authors
          : authors // ignore: cast_nullable_to_non_nullable
              as List<Artist>,
      artists: null == artists
          ? _value._artists
          : artists // ignore: cast_nullable_to_non_nullable
              as List<Artist>,
      contentRating: null == contentRating
          ? _value.contentRating
          : contentRating // ignore: cast_nullable_to_non_nullable
              as String,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      description: null == description
          ? _value.description
          : description // ignore: cast_nullable_to_non_nullable
              as String,
      isLocked: null == isLocked
          ? _value.isLocked
          : isLocked // ignore: cast_nullable_to_non_nullable
              as bool,
      lastChapter: null == lastChapter
          ? _value.lastChapter
          : lastChapter // ignore: cast_nullable_to_non_nullable
              as String,
      lastVolume: null == lastVolume
          ? _value.lastVolume
          : lastVolume // ignore: cast_nullable_to_non_nullable
              as String,
      localizedAltTitles: null == localizedAltTitles
          ? _value._localizedAltTitles
          : localizedAltTitles // ignore: cast_nullable_to_non_nullable
              as List<Localized>,
      localizedDescription: null == localizedDescription
          ? _value.localizedDescription
          : localizedDescription // ignore: cast_nullable_to_non_nullable
              as Localized,
      localizedTitle: null == localizedTitle
          ? _value.localizedTitle
          : localizedTitle // ignore: cast_nullable_to_non_nullable
              as Localized,
      originalLanguage: null == originalLanguage
          ? _value.originalLanguage
          : originalLanguage // ignore: cast_nullable_to_non_nullable
              as String,
      publicationDemographic: null == publicationDemographic
          ? _value.publicationDemographic
          : publicationDemographic // ignore: cast_nullable_to_non_nullable
              as String,
      state: null == state
          ? _value.state
          : state // ignore: cast_nullable_to_non_nullable
              as String,
      status: null == status
          ? _value.status
          : status // ignore: cast_nullable_to_non_nullable
              as String,
      tags: null == tags
          ? _value._tags
          : tags // ignore: cast_nullable_to_non_nullable
              as List<Tag>,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      version: null == version
          ? _value.version
          : version // ignore: cast_nullable_to_non_nullable
              as int,
      year: null == year
          ? _value.year
          : year // ignore: cast_nullable_to_non_nullable
              as int,
      mainCover: null == mainCover
          ? _value.mainCover
          : mainCover // ignore: cast_nullable_to_non_nullable
              as MainCover,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_Title with DiagnosticableTreeMixin implements _Title {
  const _$_Title(
      {required this.ready,
      required this.id,
      this.title = "",
      final List<String> altTitles = const [],
      final List<Artist> authors = const [],
      final List<Artist> artists = const [],
      this.contentRating = "",
      required this.createdAt,
      this.description = "",
      required this.isLocked,
      this.lastChapter = "",
      this.lastVolume = "",
      final List<Localized> localizedAltTitles = const [],
      required this.localizedDescription,
      required this.localizedTitle,
      this.originalLanguage = "",
      this.publicationDemographic = "",
      this.state = "",
      this.status = "",
      final List<Tag> tags = const [],
      required this.updatedAt,
      this.version = -1,
      this.year = -1,
      required this.mainCover})
      : _altTitles = altTitles,
        _authors = authors,
        _artists = artists,
        _localizedAltTitles = localizedAltTitles,
        _tags = tags;

  factory _$_Title.fromJson(Map<String, dynamic> json) =>
      _$$_TitleFromJson(json);

  @override
  final bool ready;
  @override
  final String id;
  @override
  @JsonKey()
  final String title;
  final List<String> _altTitles;
  @override
  @JsonKey()
  List<String> get altTitles {
    if (_altTitles is EqualUnmodifiableListView) return _altTitles;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_altTitles);
  }

  final List<Artist> _authors;
  @override
  @JsonKey()
  List<Artist> get authors {
    if (_authors is EqualUnmodifiableListView) return _authors;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_authors);
  }

  final List<Artist> _artists;
  @override
  @JsonKey()
  List<Artist> get artists {
    if (_artists is EqualUnmodifiableListView) return _artists;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_artists);
  }

  @override
  @JsonKey()
  final String contentRating;
  @override
  final DateTime createdAt;
  @override
  @JsonKey()
  final String description;
  @override
  final bool isLocked;
  @override
  @JsonKey()
  final String lastChapter;
  @override
  @JsonKey()
  final String lastVolume;
  final List<Localized> _localizedAltTitles;
  @override
  @JsonKey()
  List<Localized> get localizedAltTitles {
    if (_localizedAltTitles is EqualUnmodifiableListView)
      return _localizedAltTitles;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_localizedAltTitles);
  }

  @override
  final Localized localizedDescription;
  @override
  final Localized localizedTitle;
  @override
  @JsonKey()
  final String originalLanguage;
  @override
  @JsonKey()
  final String publicationDemographic;
  @override
  @JsonKey()
  final String state;
  @override
  @JsonKey()
  final String status;
  final List<Tag> _tags;
  @override
  @JsonKey()
  List<Tag> get tags {
    if (_tags is EqualUnmodifiableListView) return _tags;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_tags);
  }

  @override
  final DateTime updatedAt;
  @override
  @JsonKey()
  final int version;
  @override
  @JsonKey()
  final int year;
  @override
  final MainCover mainCover;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'Title(ready: $ready, id: $id, title: $title, altTitles: $altTitles, authors: $authors, artists: $artists, contentRating: $contentRating, createdAt: $createdAt, description: $description, isLocked: $isLocked, lastChapter: $lastChapter, lastVolume: $lastVolume, localizedAltTitles: $localizedAltTitles, localizedDescription: $localizedDescription, localizedTitle: $localizedTitle, originalLanguage: $originalLanguage, publicationDemographic: $publicationDemographic, state: $state, status: $status, tags: $tags, updatedAt: $updatedAt, version: $version, year: $year, mainCover: $mainCover)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'Title'))
      ..add(DiagnosticsProperty('ready', ready))
      ..add(DiagnosticsProperty('id', id))
      ..add(DiagnosticsProperty('title', title))
      ..add(DiagnosticsProperty('altTitles', altTitles))
      ..add(DiagnosticsProperty('authors', authors))
      ..add(DiagnosticsProperty('artists', artists))
      ..add(DiagnosticsProperty('contentRating', contentRating))
      ..add(DiagnosticsProperty('createdAt', createdAt))
      ..add(DiagnosticsProperty('description', description))
      ..add(DiagnosticsProperty('isLocked', isLocked))
      ..add(DiagnosticsProperty('lastChapter', lastChapter))
      ..add(DiagnosticsProperty('lastVolume', lastVolume))
      ..add(DiagnosticsProperty('localizedAltTitles', localizedAltTitles))
      ..add(DiagnosticsProperty('localizedDescription', localizedDescription))
      ..add(DiagnosticsProperty('localizedTitle', localizedTitle))
      ..add(DiagnosticsProperty('originalLanguage', originalLanguage))
      ..add(
          DiagnosticsProperty('publicationDemographic', publicationDemographic))
      ..add(DiagnosticsProperty('state', state))
      ..add(DiagnosticsProperty('status', status))
      ..add(DiagnosticsProperty('tags', tags))
      ..add(DiagnosticsProperty('updatedAt', updatedAt))
      ..add(DiagnosticsProperty('version', version))
      ..add(DiagnosticsProperty('year', year))
      ..add(DiagnosticsProperty('mainCover', mainCover));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_Title &&
            (identical(other.ready, ready) || other.ready == ready) &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.title, title) || other.title == title) &&
            const DeepCollectionEquality()
                .equals(other._altTitles, _altTitles) &&
            const DeepCollectionEquality().equals(other._authors, _authors) &&
            const DeepCollectionEquality().equals(other._artists, _artists) &&
            (identical(other.contentRating, contentRating) ||
                other.contentRating == contentRating) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.description, description) ||
                other.description == description) &&
            (identical(other.isLocked, isLocked) ||
                other.isLocked == isLocked) &&
            (identical(other.lastChapter, lastChapter) ||
                other.lastChapter == lastChapter) &&
            (identical(other.lastVolume, lastVolume) ||
                other.lastVolume == lastVolume) &&
            const DeepCollectionEquality()
                .equals(other._localizedAltTitles, _localizedAltTitles) &&
            (identical(other.localizedDescription, localizedDescription) ||
                other.localizedDescription == localizedDescription) &&
            (identical(other.localizedTitle, localizedTitle) ||
                other.localizedTitle == localizedTitle) &&
            (identical(other.originalLanguage, originalLanguage) ||
                other.originalLanguage == originalLanguage) &&
            (identical(other.publicationDemographic, publicationDemographic) ||
                other.publicationDemographic == publicationDemographic) &&
            (identical(other.state, state) || other.state == state) &&
            (identical(other.status, status) || other.status == status) &&
            const DeepCollectionEquality().equals(other._tags, _tags) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt) &&
            (identical(other.version, version) || other.version == version) &&
            (identical(other.year, year) || other.year == year) &&
            (identical(other.mainCover, mainCover) ||
                other.mainCover == mainCover));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hashAll([
        runtimeType,
        ready,
        id,
        title,
        const DeepCollectionEquality().hash(_altTitles),
        const DeepCollectionEquality().hash(_authors),
        const DeepCollectionEquality().hash(_artists),
        contentRating,
        createdAt,
        description,
        isLocked,
        lastChapter,
        lastVolume,
        const DeepCollectionEquality().hash(_localizedAltTitles),
        localizedDescription,
        localizedTitle,
        originalLanguage,
        publicationDemographic,
        state,
        status,
        const DeepCollectionEquality().hash(_tags),
        updatedAt,
        version,
        year,
        mainCover
      ]);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_TitleCopyWith<_$_Title> get copyWith =>
      __$$_TitleCopyWithImpl<_$_Title>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_TitleToJson(
      this,
    );
  }
}

abstract class _Title implements Title {
  const factory _Title(
      {required final bool ready,
      required final String id,
      final String title,
      final List<String> altTitles,
      final List<Artist> authors,
      final List<Artist> artists,
      final String contentRating,
      required final DateTime createdAt,
      final String description,
      required final bool isLocked,
      final String lastChapter,
      final String lastVolume,
      final List<Localized> localizedAltTitles,
      required final Localized localizedDescription,
      required final Localized localizedTitle,
      final String originalLanguage,
      final String publicationDemographic,
      final String state,
      final String status,
      final List<Tag> tags,
      required final DateTime updatedAt,
      final int version,
      final int year,
      required final MainCover mainCover}) = _$_Title;

  factory _Title.fromJson(Map<String, dynamic> json) = _$_Title.fromJson;

  @override
  bool get ready;
  @override
  String get id;
  @override
  String get title;
  @override
  List<String> get altTitles;
  @override
  List<Artist> get authors;
  @override
  List<Artist> get artists;
  @override
  String get contentRating;
  @override
  DateTime get createdAt;
  @override
  String get description;
  @override
  bool get isLocked;
  @override
  String get lastChapter;
  @override
  String get lastVolume;
  @override
  List<Localized> get localizedAltTitles;
  @override
  Localized get localizedDescription;
  @override
  Localized get localizedTitle;
  @override
  String get originalLanguage;
  @override
  String get publicationDemographic;
  @override
  String get state;
  @override
  String get status;
  @override
  List<Tag> get tags;
  @override
  DateTime get updatedAt;
  @override
  int get version;
  @override
  int get year;
  @override
  MainCover get mainCover;
  @override
  @JsonKey(ignore: true)
  _$$_TitleCopyWith<_$_Title> get copyWith =>
      throw _privateConstructorUsedError;
}

Artist _$ArtistFromJson(Map<String, dynamic> json) {
  return _Artist.fromJson(json);
}

/// @nodoc
mixin _$Artist {
  String get id => throw _privateConstructorUsedError;
  Biography get biography => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  NetworkImage get imageUrl => throw _privateConstructorUsedError;
  List<String> get mangaIds => throw _privateConstructorUsedError;
  String get name => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $ArtistCopyWith<Artist> get copyWith => throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $ArtistCopyWith<$Res> {
  factory $ArtistCopyWith(Artist value, $Res Function(Artist) then) =
      _$ArtistCopyWithImpl<$Res, Artist>;
  @useResult
  $Res call(
      {String id,
      Biography biography,
      DateTime createdAt,
      NetworkImage imageUrl,
      List<String> mangaIds,
      String name,
      DateTime updatedAt});

  $BiographyCopyWith<$Res> get biography;
  $NetworkImageCopyWith<$Res> get imageUrl;
}

/// @nodoc
class _$ArtistCopyWithImpl<$Res, $Val extends Artist>
    implements $ArtistCopyWith<$Res> {
  _$ArtistCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? biography = null,
    Object? createdAt = null,
    Object? imageUrl = null,
    Object? mangaIds = null,
    Object? name = null,
    Object? updatedAt = null,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      biography: null == biography
          ? _value.biography
          : biography // ignore: cast_nullable_to_non_nullable
              as Biography,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      imageUrl: null == imageUrl
          ? _value.imageUrl
          : imageUrl // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      mangaIds: null == mangaIds
          ? _value.mangaIds
          : mangaIds // ignore: cast_nullable_to_non_nullable
              as List<String>,
      name: null == name
          ? _value.name
          : name // ignore: cast_nullable_to_non_nullable
              as String,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ) as $Val);
  }

  @override
  @pragma('vm:prefer-inline')
  $BiographyCopyWith<$Res> get biography {
    return $BiographyCopyWith<$Res>(_value.biography, (value) {
      return _then(_value.copyWith(biography: value) as $Val);
    });
  }

  @override
  @pragma('vm:prefer-inline')
  $NetworkImageCopyWith<$Res> get imageUrl {
    return $NetworkImageCopyWith<$Res>(_value.imageUrl, (value) {
      return _then(_value.copyWith(imageUrl: value) as $Val);
    });
  }
}

/// @nodoc
abstract class _$$_ArtistCopyWith<$Res> implements $ArtistCopyWith<$Res> {
  factory _$$_ArtistCopyWith(_$_Artist value, $Res Function(_$_Artist) then) =
      __$$_ArtistCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      Biography biography,
      DateTime createdAt,
      NetworkImage imageUrl,
      List<String> mangaIds,
      String name,
      DateTime updatedAt});

  @override
  $BiographyCopyWith<$Res> get biography;
  @override
  $NetworkImageCopyWith<$Res> get imageUrl;
}

/// @nodoc
class __$$_ArtistCopyWithImpl<$Res>
    extends _$ArtistCopyWithImpl<$Res, _$_Artist>
    implements _$$_ArtistCopyWith<$Res> {
  __$$_ArtistCopyWithImpl(_$_Artist _value, $Res Function(_$_Artist) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? biography = null,
    Object? createdAt = null,
    Object? imageUrl = null,
    Object? mangaIds = null,
    Object? name = null,
    Object? updatedAt = null,
  }) {
    return _then(_$_Artist(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      biography: null == biography
          ? _value.biography
          : biography // ignore: cast_nullable_to_non_nullable
              as Biography,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      imageUrl: null == imageUrl
          ? _value.imageUrl
          : imageUrl // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      mangaIds: null == mangaIds
          ? _value._mangaIds
          : mangaIds // ignore: cast_nullable_to_non_nullable
              as List<String>,
      name: null == name
          ? _value.name
          : name // ignore: cast_nullable_to_non_nullable
              as String,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_Artist with DiagnosticableTreeMixin implements _Artist {
  const _$_Artist(
      {required this.id,
      required this.biography,
      required this.createdAt,
      required this.imageUrl,
      final List<String> mangaIds = const [],
      this.name = "",
      required this.updatedAt})
      : _mangaIds = mangaIds;

  factory _$_Artist.fromJson(Map<String, dynamic> json) =>
      _$$_ArtistFromJson(json);

  @override
  final String id;
  @override
  final Biography biography;
  @override
  final DateTime createdAt;
  @override
  final NetworkImage imageUrl;
  final List<String> _mangaIds;
  @override
  @JsonKey()
  List<String> get mangaIds {
    if (_mangaIds is EqualUnmodifiableListView) return _mangaIds;
    // ignore: implicit_dynamic_type
    return EqualUnmodifiableListView(_mangaIds);
  }

  @override
  @JsonKey()
  final String name;
  @override
  final DateTime updatedAt;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'Artist(id: $id, biography: $biography, createdAt: $createdAt, imageUrl: $imageUrl, mangaIds: $mangaIds, name: $name, updatedAt: $updatedAt)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'Artist'))
      ..add(DiagnosticsProperty('id', id))
      ..add(DiagnosticsProperty('biography', biography))
      ..add(DiagnosticsProperty('createdAt', createdAt))
      ..add(DiagnosticsProperty('imageUrl', imageUrl))
      ..add(DiagnosticsProperty('mangaIds', mangaIds))
      ..add(DiagnosticsProperty('name', name))
      ..add(DiagnosticsProperty('updatedAt', updatedAt));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_Artist &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.biography, biography) ||
                other.biography == biography) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.imageUrl, imageUrl) ||
                other.imageUrl == imageUrl) &&
            const DeepCollectionEquality().equals(other._mangaIds, _mangaIds) &&
            (identical(other.name, name) || other.name == name) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      biography,
      createdAt,
      imageUrl,
      const DeepCollectionEquality().hash(_mangaIds),
      name,
      updatedAt);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_ArtistCopyWith<_$_Artist> get copyWith =>
      __$$_ArtistCopyWithImpl<_$_Artist>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_ArtistToJson(
      this,
    );
  }
}

abstract class _Artist implements Artist {
  const factory _Artist(
      {required final String id,
      required final Biography biography,
      required final DateTime createdAt,
      required final NetworkImage imageUrl,
      final List<String> mangaIds,
      final String name,
      required final DateTime updatedAt}) = _$_Artist;

  factory _Artist.fromJson(Map<String, dynamic> json) = _$_Artist.fromJson;

  @override
  String get id;
  @override
  Biography get biography;
  @override
  DateTime get createdAt;
  @override
  NetworkImage get imageUrl;
  @override
  List<String> get mangaIds;
  @override
  String get name;
  @override
  DateTime get updatedAt;
  @override
  @JsonKey(ignore: true)
  _$$_ArtistCopyWith<_$_Artist> get copyWith =>
      throw _privateConstructorUsedError;
}

Biography _$BiographyFromJson(Map<String, dynamic> json) {
  return _Biography.fromJson(json);
}

/// @nodoc
mixin _$Biography {
  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $BiographyCopyWith<$Res> {
  factory $BiographyCopyWith(Biography value, $Res Function(Biography) then) =
      _$BiographyCopyWithImpl<$Res, Biography>;
}

/// @nodoc
class _$BiographyCopyWithImpl<$Res, $Val extends Biography>
    implements $BiographyCopyWith<$Res> {
  _$BiographyCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;
}

/// @nodoc
abstract class _$$_BiographyCopyWith<$Res> {
  factory _$$_BiographyCopyWith(
          _$_Biography value, $Res Function(_$_Biography) then) =
      __$$_BiographyCopyWithImpl<$Res>;
}

/// @nodoc
class __$$_BiographyCopyWithImpl<$Res>
    extends _$BiographyCopyWithImpl<$Res, _$_Biography>
    implements _$$_BiographyCopyWith<$Res> {
  __$$_BiographyCopyWithImpl(
      _$_Biography _value, $Res Function(_$_Biography) _then)
      : super(_value, _then);
}

/// @nodoc
@JsonSerializable()
class _$_Biography with DiagnosticableTreeMixin implements _Biography {
  const _$_Biography();

  factory _$_Biography.fromJson(Map<String, dynamic> json) =>
      _$$_BiographyFromJson(json);

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'Biography()';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties.add(DiagnosticsProperty('type', 'Biography'));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType && other is _$_Biography);
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => runtimeType.hashCode;

  @override
  Map<String, dynamic> toJson() {
    return _$$_BiographyToJson(
      this,
    );
  }
}

abstract class _Biography implements Biography {
  const factory _Biography() = _$_Biography;

  factory _Biography.fromJson(Map<String, dynamic> json) =
      _$_Biography.fromJson;
}

Localized _$LocalizedFromJson(Map<String, dynamic> json) {
  return _Localized.fromJson(json);
}

/// @nodoc
mixin _$Localized {
  String get locale => throw _privateConstructorUsedError;
  String get string => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $LocalizedCopyWith<Localized> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $LocalizedCopyWith<$Res> {
  factory $LocalizedCopyWith(Localized value, $Res Function(Localized) then) =
      _$LocalizedCopyWithImpl<$Res, Localized>;
  @useResult
  $Res call({String locale, String string});
}

/// @nodoc
class _$LocalizedCopyWithImpl<$Res, $Val extends Localized>
    implements $LocalizedCopyWith<$Res> {
  _$LocalizedCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? locale = null,
    Object? string = null,
  }) {
    return _then(_value.copyWith(
      locale: null == locale
          ? _value.locale
          : locale // ignore: cast_nullable_to_non_nullable
              as String,
      string: null == string
          ? _value.string
          : string // ignore: cast_nullable_to_non_nullable
              as String,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$_LocalizedCopyWith<$Res> implements $LocalizedCopyWith<$Res> {
  factory _$$_LocalizedCopyWith(
          _$_Localized value, $Res Function(_$_Localized) then) =
      __$$_LocalizedCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({String locale, String string});
}

/// @nodoc
class __$$_LocalizedCopyWithImpl<$Res>
    extends _$LocalizedCopyWithImpl<$Res, _$_Localized>
    implements _$$_LocalizedCopyWith<$Res> {
  __$$_LocalizedCopyWithImpl(
      _$_Localized _value, $Res Function(_$_Localized) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? locale = null,
    Object? string = null,
  }) {
    return _then(_$_Localized(
      locale: null == locale
          ? _value.locale
          : locale // ignore: cast_nullable_to_non_nullable
              as String,
      string: null == string
          ? _value.string
          : string // ignore: cast_nullable_to_non_nullable
              as String,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_Localized with DiagnosticableTreeMixin implements _Localized {
  const _$_Localized({this.locale = "", this.string = ""});

  factory _$_Localized.fromJson(Map<String, dynamic> json) =>
      _$$_LocalizedFromJson(json);

  @override
  @JsonKey()
  final String locale;
  @override
  @JsonKey()
  final String string;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'Localized(locale: $locale, string: $string)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'Localized'))
      ..add(DiagnosticsProperty('locale', locale))
      ..add(DiagnosticsProperty('string', string));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_Localized &&
            (identical(other.locale, locale) || other.locale == locale) &&
            (identical(other.string, string) || other.string == string));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hash(runtimeType, locale, string);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_LocalizedCopyWith<_$_Localized> get copyWith =>
      __$$_LocalizedCopyWithImpl<_$_Localized>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_LocalizedToJson(
      this,
    );
  }
}

abstract class _Localized implements Localized {
  const factory _Localized({final String locale, final String string}) =
      _$_Localized;

  factory _Localized.fromJson(Map<String, dynamic> json) =
      _$_Localized.fromJson;

  @override
  String get locale;
  @override
  String get string;
  @override
  @JsonKey(ignore: true)
  _$$_LocalizedCopyWith<_$_Localized> get copyWith =>
      throw _privateConstructorUsedError;
}

MainCover _$MainCoverFromJson(Map<String, dynamic> json) {
  return _MainCover.fromJson(json);
}

/// @nodoc
mixin _$MainCover {
  String get id => throw _privateConstructorUsedError;
  DateTime get createdAt => throw _privateConstructorUsedError;
  String get description => throw _privateConstructorUsedError;
  NetworkImage get image256 => throw _privateConstructorUsedError;
  NetworkImage get image512 => throw _privateConstructorUsedError;
  NetworkImage get imageSource => throw _privateConstructorUsedError;
  String get locale => throw _privateConstructorUsedError;
  String get mangaId => throw _privateConstructorUsedError;
  DateTime get updatedAt => throw _privateConstructorUsedError;
  String get volume => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $MainCoverCopyWith<MainCover> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $MainCoverCopyWith<$Res> {
  factory $MainCoverCopyWith(MainCover value, $Res Function(MainCover) then) =
      _$MainCoverCopyWithImpl<$Res, MainCover>;
  @useResult
  $Res call(
      {String id,
      DateTime createdAt,
      String description,
      NetworkImage image256,
      NetworkImage image512,
      NetworkImage imageSource,
      String locale,
      String mangaId,
      DateTime updatedAt,
      String volume});

  $NetworkImageCopyWith<$Res> get image256;
  $NetworkImageCopyWith<$Res> get image512;
  $NetworkImageCopyWith<$Res> get imageSource;
}

/// @nodoc
class _$MainCoverCopyWithImpl<$Res, $Val extends MainCover>
    implements $MainCoverCopyWith<$Res> {
  _$MainCoverCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? createdAt = null,
    Object? description = null,
    Object? image256 = null,
    Object? image512 = null,
    Object? imageSource = null,
    Object? locale = null,
    Object? mangaId = null,
    Object? updatedAt = null,
    Object? volume = null,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      description: null == description
          ? _value.description
          : description // ignore: cast_nullable_to_non_nullable
              as String,
      image256: null == image256
          ? _value.image256
          : image256 // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      image512: null == image512
          ? _value.image512
          : image512 // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      imageSource: null == imageSource
          ? _value.imageSource
          : imageSource // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      locale: null == locale
          ? _value.locale
          : locale // ignore: cast_nullable_to_non_nullable
              as String,
      mangaId: null == mangaId
          ? _value.mangaId
          : mangaId // ignore: cast_nullable_to_non_nullable
              as String,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      volume: null == volume
          ? _value.volume
          : volume // ignore: cast_nullable_to_non_nullable
              as String,
    ) as $Val);
  }

  @override
  @pragma('vm:prefer-inline')
  $NetworkImageCopyWith<$Res> get image256 {
    return $NetworkImageCopyWith<$Res>(_value.image256, (value) {
      return _then(_value.copyWith(image256: value) as $Val);
    });
  }

  @override
  @pragma('vm:prefer-inline')
  $NetworkImageCopyWith<$Res> get image512 {
    return $NetworkImageCopyWith<$Res>(_value.image512, (value) {
      return _then(_value.copyWith(image512: value) as $Val);
    });
  }

  @override
  @pragma('vm:prefer-inline')
  $NetworkImageCopyWith<$Res> get imageSource {
    return $NetworkImageCopyWith<$Res>(_value.imageSource, (value) {
      return _then(_value.copyWith(imageSource: value) as $Val);
    });
  }
}

/// @nodoc
abstract class _$$_MainCoverCopyWith<$Res> implements $MainCoverCopyWith<$Res> {
  factory _$$_MainCoverCopyWith(
          _$_MainCover value, $Res Function(_$_MainCover) then) =
      __$$_MainCoverCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      DateTime createdAt,
      String description,
      NetworkImage image256,
      NetworkImage image512,
      NetworkImage imageSource,
      String locale,
      String mangaId,
      DateTime updatedAt,
      String volume});

  @override
  $NetworkImageCopyWith<$Res> get image256;
  @override
  $NetworkImageCopyWith<$Res> get image512;
  @override
  $NetworkImageCopyWith<$Res> get imageSource;
}

/// @nodoc
class __$$_MainCoverCopyWithImpl<$Res>
    extends _$MainCoverCopyWithImpl<$Res, _$_MainCover>
    implements _$$_MainCoverCopyWith<$Res> {
  __$$_MainCoverCopyWithImpl(
      _$_MainCover _value, $Res Function(_$_MainCover) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? createdAt = null,
    Object? description = null,
    Object? image256 = null,
    Object? image512 = null,
    Object? imageSource = null,
    Object? locale = null,
    Object? mangaId = null,
    Object? updatedAt = null,
    Object? volume = null,
  }) {
    return _then(_$_MainCover(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      createdAt: null == createdAt
          ? _value.createdAt
          : createdAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      description: null == description
          ? _value.description
          : description // ignore: cast_nullable_to_non_nullable
              as String,
      image256: null == image256
          ? _value.image256
          : image256 // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      image512: null == image512
          ? _value.image512
          : image512 // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      imageSource: null == imageSource
          ? _value.imageSource
          : imageSource // ignore: cast_nullable_to_non_nullable
              as NetworkImage,
      locale: null == locale
          ? _value.locale
          : locale // ignore: cast_nullable_to_non_nullable
              as String,
      mangaId: null == mangaId
          ? _value.mangaId
          : mangaId // ignore: cast_nullable_to_non_nullable
              as String,
      updatedAt: null == updatedAt
          ? _value.updatedAt
          : updatedAt // ignore: cast_nullable_to_non_nullable
              as DateTime,
      volume: null == volume
          ? _value.volume
          : volume // ignore: cast_nullable_to_non_nullable
              as String,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_MainCover with DiagnosticableTreeMixin implements _MainCover {
  const _$_MainCover(
      {this.id = "",
      required this.createdAt,
      this.description = "",
      required this.image256,
      required this.image512,
      required this.imageSource,
      this.locale = "",
      this.mangaId = "",
      required this.updatedAt,
      this.volume = ""});

  factory _$_MainCover.fromJson(Map<String, dynamic> json) =>
      _$$_MainCoverFromJson(json);

  @override
  @JsonKey()
  final String id;
  @override
  final DateTime createdAt;
  @override
  @JsonKey()
  final String description;
  @override
  final NetworkImage image256;
  @override
  final NetworkImage image512;
  @override
  final NetworkImage imageSource;
  @override
  @JsonKey()
  final String locale;
  @override
  @JsonKey()
  final String mangaId;
  @override
  final DateTime updatedAt;
  @override
  @JsonKey()
  final String volume;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'MainCover(id: $id, createdAt: $createdAt, description: $description, image256: $image256, image512: $image512, imageSource: $imageSource, locale: $locale, mangaId: $mangaId, updatedAt: $updatedAt, volume: $volume)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'MainCover'))
      ..add(DiagnosticsProperty('id', id))
      ..add(DiagnosticsProperty('createdAt', createdAt))
      ..add(DiagnosticsProperty('description', description))
      ..add(DiagnosticsProperty('image256', image256))
      ..add(DiagnosticsProperty('image512', image512))
      ..add(DiagnosticsProperty('imageSource', imageSource))
      ..add(DiagnosticsProperty('locale', locale))
      ..add(DiagnosticsProperty('mangaId', mangaId))
      ..add(DiagnosticsProperty('updatedAt', updatedAt))
      ..add(DiagnosticsProperty('volume', volume));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_MainCover &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.createdAt, createdAt) ||
                other.createdAt == createdAt) &&
            (identical(other.description, description) ||
                other.description == description) &&
            (identical(other.image256, image256) ||
                other.image256 == image256) &&
            (identical(other.image512, image512) ||
                other.image512 == image512) &&
            (identical(other.imageSource, imageSource) ||
                other.imageSource == imageSource) &&
            (identical(other.locale, locale) || other.locale == locale) &&
            (identical(other.mangaId, mangaId) || other.mangaId == mangaId) &&
            (identical(other.updatedAt, updatedAt) ||
                other.updatedAt == updatedAt) &&
            (identical(other.volume, volume) || other.volume == volume));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hash(runtimeType, id, createdAt, description,
      image256, image512, imageSource, locale, mangaId, updatedAt, volume);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_MainCoverCopyWith<_$_MainCover> get copyWith =>
      __$$_MainCoverCopyWithImpl<_$_MainCover>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_MainCoverToJson(
      this,
    );
  }
}

abstract class _MainCover implements MainCover {
  const factory _MainCover(
      {final String id,
      required final DateTime createdAt,
      final String description,
      required final NetworkImage image256,
      required final NetworkImage image512,
      required final NetworkImage imageSource,
      final String locale,
      final String mangaId,
      required final DateTime updatedAt,
      final String volume}) = _$_MainCover;

  factory _MainCover.fromJson(Map<String, dynamic> json) =
      _$_MainCover.fromJson;

  @override
  String get id;
  @override
  DateTime get createdAt;
  @override
  String get description;
  @override
  NetworkImage get image256;
  @override
  NetworkImage get image512;
  @override
  NetworkImage get imageSource;
  @override
  String get locale;
  @override
  String get mangaId;
  @override
  DateTime get updatedAt;
  @override
  String get volume;
  @override
  @JsonKey(ignore: true)
  _$$_MainCoverCopyWith<_$_MainCover> get copyWith =>
      throw _privateConstructorUsedError;
}

Tag _$TagFromJson(Map<String, dynamic> json) {
  return _Tag.fromJson(json);
}

/// @nodoc
mixin _$Tag {
  String get id => throw _privateConstructorUsedError;
  String get name => throw _privateConstructorUsedError;
  dynamic get description => throw _privateConstructorUsedError;
  Localized get localizedName => throw _privateConstructorUsedError;
  Biography get localizedDescription => throw _privateConstructorUsedError;
  String get group => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $TagCopyWith<Tag> get copyWith => throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $TagCopyWith<$Res> {
  factory $TagCopyWith(Tag value, $Res Function(Tag) then) =
      _$TagCopyWithImpl<$Res, Tag>;
  @useResult
  $Res call(
      {String id,
      String name,
      dynamic description,
      Localized localizedName,
      Biography localizedDescription,
      String group});

  $LocalizedCopyWith<$Res> get localizedName;
  $BiographyCopyWith<$Res> get localizedDescription;
}

/// @nodoc
class _$TagCopyWithImpl<$Res, $Val extends Tag> implements $TagCopyWith<$Res> {
  _$TagCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? name = null,
    Object? description = freezed,
    Object? localizedName = null,
    Object? localizedDescription = null,
    Object? group = null,
  }) {
    return _then(_value.copyWith(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      name: null == name
          ? _value.name
          : name // ignore: cast_nullable_to_non_nullable
              as String,
      description: freezed == description
          ? _value.description
          : description // ignore: cast_nullable_to_non_nullable
              as dynamic,
      localizedName: null == localizedName
          ? _value.localizedName
          : localizedName // ignore: cast_nullable_to_non_nullable
              as Localized,
      localizedDescription: null == localizedDescription
          ? _value.localizedDescription
          : localizedDescription // ignore: cast_nullable_to_non_nullable
              as Biography,
      group: null == group
          ? _value.group
          : group // ignore: cast_nullable_to_non_nullable
              as String,
    ) as $Val);
  }

  @override
  @pragma('vm:prefer-inline')
  $LocalizedCopyWith<$Res> get localizedName {
    return $LocalizedCopyWith<$Res>(_value.localizedName, (value) {
      return _then(_value.copyWith(localizedName: value) as $Val);
    });
  }

  @override
  @pragma('vm:prefer-inline')
  $BiographyCopyWith<$Res> get localizedDescription {
    return $BiographyCopyWith<$Res>(_value.localizedDescription, (value) {
      return _then(_value.copyWith(localizedDescription: value) as $Val);
    });
  }
}

/// @nodoc
abstract class _$$_TagCopyWith<$Res> implements $TagCopyWith<$Res> {
  factory _$$_TagCopyWith(_$_Tag value, $Res Function(_$_Tag) then) =
      __$$_TagCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call(
      {String id,
      String name,
      dynamic description,
      Localized localizedName,
      Biography localizedDescription,
      String group});

  @override
  $LocalizedCopyWith<$Res> get localizedName;
  @override
  $BiographyCopyWith<$Res> get localizedDescription;
}

/// @nodoc
class __$$_TagCopyWithImpl<$Res> extends _$TagCopyWithImpl<$Res, _$_Tag>
    implements _$$_TagCopyWith<$Res> {
  __$$_TagCopyWithImpl(_$_Tag _value, $Res Function(_$_Tag) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? id = null,
    Object? name = null,
    Object? description = freezed,
    Object? localizedName = null,
    Object? localizedDescription = null,
    Object? group = null,
  }) {
    return _then(_$_Tag(
      id: null == id
          ? _value.id
          : id // ignore: cast_nullable_to_non_nullable
              as String,
      name: null == name
          ? _value.name
          : name // ignore: cast_nullable_to_non_nullable
              as String,
      description: freezed == description
          ? _value.description
          : description // ignore: cast_nullable_to_non_nullable
              as dynamic,
      localizedName: null == localizedName
          ? _value.localizedName
          : localizedName // ignore: cast_nullable_to_non_nullable
              as Localized,
      localizedDescription: null == localizedDescription
          ? _value.localizedDescription
          : localizedDescription // ignore: cast_nullable_to_non_nullable
              as Biography,
      group: null == group
          ? _value.group
          : group // ignore: cast_nullable_to_non_nullable
              as String,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_Tag with DiagnosticableTreeMixin implements _Tag {
  const _$_Tag(
      {required this.id,
      this.name = "",
      this.description = "",
      required this.localizedName,
      required this.localizedDescription,
      this.group = ""});

  factory _$_Tag.fromJson(Map<String, dynamic> json) => _$$_TagFromJson(json);

  @override
  final String id;
  @override
  @JsonKey()
  final String name;
  @override
  @JsonKey()
  final dynamic description;
  @override
  final Localized localizedName;
  @override
  final Biography localizedDescription;
  @override
  @JsonKey()
  final String group;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'Tag(id: $id, name: $name, description: $description, localizedName: $localizedName, localizedDescription: $localizedDescription, group: $group)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'Tag'))
      ..add(DiagnosticsProperty('id', id))
      ..add(DiagnosticsProperty('name', name))
      ..add(DiagnosticsProperty('description', description))
      ..add(DiagnosticsProperty('localizedName', localizedName))
      ..add(DiagnosticsProperty('localizedDescription', localizedDescription))
      ..add(DiagnosticsProperty('group', group));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_Tag &&
            (identical(other.id, id) || other.id == id) &&
            (identical(other.name, name) || other.name == name) &&
            const DeepCollectionEquality()
                .equals(other.description, description) &&
            (identical(other.localizedName, localizedName) ||
                other.localizedName == localizedName) &&
            (identical(other.localizedDescription, localizedDescription) ||
                other.localizedDescription == localizedDescription) &&
            (identical(other.group, group) || other.group == group));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hash(
      runtimeType,
      id,
      name,
      const DeepCollectionEquality().hash(description),
      localizedName,
      localizedDescription,
      group);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_TagCopyWith<_$_Tag> get copyWith =>
      __$$_TagCopyWithImpl<_$_Tag>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_TagToJson(
      this,
    );
  }
}

abstract class _Tag implements Tag {
  const factory _Tag(
      {required final String id,
      final String name,
      final dynamic description,
      required final Localized localizedName,
      required final Biography localizedDescription,
      final String group}) = _$_Tag;

  factory _Tag.fromJson(Map<String, dynamic> json) = _$_Tag.fromJson;

  @override
  String get id;
  @override
  String get name;
  @override
  dynamic get description;
  @override
  Localized get localizedName;
  @override
  Biography get localizedDescription;
  @override
  String get group;
  @override
  @JsonKey(ignore: true)
  _$$_TagCopyWith<_$_Tag> get copyWith => throw _privateConstructorUsedError;
}

NetworkImage _$NetworkImageFromJson(Map<String, dynamic> json) {
  return _NetworkImage.fromJson(json);
}

/// @nodoc
mixin _$NetworkImage {
  String get originalUrl => throw _privateConstructorUsedError;
  String get proxyUrl => throw _privateConstructorUsedError;

  Map<String, dynamic> toJson() => throw _privateConstructorUsedError;
  @JsonKey(ignore: true)
  $NetworkImageCopyWith<NetworkImage> get copyWith =>
      throw _privateConstructorUsedError;
}

/// @nodoc
abstract class $NetworkImageCopyWith<$Res> {
  factory $NetworkImageCopyWith(
          NetworkImage value, $Res Function(NetworkImage) then) =
      _$NetworkImageCopyWithImpl<$Res, NetworkImage>;
  @useResult
  $Res call({String originalUrl, String proxyUrl});
}

/// @nodoc
class _$NetworkImageCopyWithImpl<$Res, $Val extends NetworkImage>
    implements $NetworkImageCopyWith<$Res> {
  _$NetworkImageCopyWithImpl(this._value, this._then);

  // ignore: unused_field
  final $Val _value;
  // ignore: unused_field
  final $Res Function($Val) _then;

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? originalUrl = null,
    Object? proxyUrl = null,
  }) {
    return _then(_value.copyWith(
      originalUrl: null == originalUrl
          ? _value.originalUrl
          : originalUrl // ignore: cast_nullable_to_non_nullable
              as String,
      proxyUrl: null == proxyUrl
          ? _value.proxyUrl
          : proxyUrl // ignore: cast_nullable_to_non_nullable
              as String,
    ) as $Val);
  }
}

/// @nodoc
abstract class _$$_NetworkImageCopyWith<$Res>
    implements $NetworkImageCopyWith<$Res> {
  factory _$$_NetworkImageCopyWith(
          _$_NetworkImage value, $Res Function(_$_NetworkImage) then) =
      __$$_NetworkImageCopyWithImpl<$Res>;
  @override
  @useResult
  $Res call({String originalUrl, String proxyUrl});
}

/// @nodoc
class __$$_NetworkImageCopyWithImpl<$Res>
    extends _$NetworkImageCopyWithImpl<$Res, _$_NetworkImage>
    implements _$$_NetworkImageCopyWith<$Res> {
  __$$_NetworkImageCopyWithImpl(
      _$_NetworkImage _value, $Res Function(_$_NetworkImage) _then)
      : super(_value, _then);

  @pragma('vm:prefer-inline')
  @override
  $Res call({
    Object? originalUrl = null,
    Object? proxyUrl = null,
  }) {
    return _then(_$_NetworkImage(
      originalUrl: null == originalUrl
          ? _value.originalUrl
          : originalUrl // ignore: cast_nullable_to_non_nullable
              as String,
      proxyUrl: null == proxyUrl
          ? _value.proxyUrl
          : proxyUrl // ignore: cast_nullable_to_non_nullable
              as String,
    ));
  }
}

/// @nodoc
@JsonSerializable()
class _$_NetworkImage with DiagnosticableTreeMixin implements _NetworkImage {
  const _$_NetworkImage({this.originalUrl = "", this.proxyUrl = ""});

  factory _$_NetworkImage.fromJson(Map<String, dynamic> json) =>
      _$$_NetworkImageFromJson(json);

  @override
  @JsonKey()
  final String originalUrl;
  @override
  @JsonKey()
  final String proxyUrl;

  @override
  String toString({DiagnosticLevel minLevel = DiagnosticLevel.info}) {
    return 'NetworkImage(originalUrl: $originalUrl, proxyUrl: $proxyUrl)';
  }

  @override
  void debugFillProperties(DiagnosticPropertiesBuilder properties) {
    super.debugFillProperties(properties);
    properties
      ..add(DiagnosticsProperty('type', 'NetworkImage'))
      ..add(DiagnosticsProperty('originalUrl', originalUrl))
      ..add(DiagnosticsProperty('proxyUrl', proxyUrl));
  }

  @override
  bool operator ==(dynamic other) {
    return identical(this, other) ||
        (other.runtimeType == runtimeType &&
            other is _$_NetworkImage &&
            (identical(other.originalUrl, originalUrl) ||
                other.originalUrl == originalUrl) &&
            (identical(other.proxyUrl, proxyUrl) ||
                other.proxyUrl == proxyUrl));
  }

  @JsonKey(ignore: true)
  @override
  int get hashCode => Object.hash(runtimeType, originalUrl, proxyUrl);

  @JsonKey(ignore: true)
  @override
  @pragma('vm:prefer-inline')
  _$$_NetworkImageCopyWith<_$_NetworkImage> get copyWith =>
      __$$_NetworkImageCopyWithImpl<_$_NetworkImage>(this, _$identity);

  @override
  Map<String, dynamic> toJson() {
    return _$$_NetworkImageToJson(
      this,
    );
  }
}

abstract class _NetworkImage implements NetworkImage {
  const factory _NetworkImage(
      {final String originalUrl, final String proxyUrl}) = _$_NetworkImage;

  factory _NetworkImage.fromJson(Map<String, dynamic> json) =
      _$_NetworkImage.fromJson;

  @override
  String get originalUrl;
  @override
  String get proxyUrl;
  @override
  @JsonKey(ignore: true)
  _$$_NetworkImageCopyWith<_$_NetworkImage> get copyWith =>
      throw _privateConstructorUsedError;
}
