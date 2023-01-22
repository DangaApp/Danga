// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'MangaTitle.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_$_MangaTitle _$$_MangaTitleFromJson(Map<String, dynamic> json) =>
    _$_MangaTitle(
      titles: (json['titles'] as List<dynamic>)
          .map((e) => Title.fromJson(e as Map<String, dynamic>))
          .toList(),
      totalResults: json['totalResults'] as int,
    );

Map<String, dynamic> _$$_MangaTitleToJson(_$_MangaTitle instance) =>
    <String, dynamic>{
      'titles': instance.titles,
      'totalResults': instance.totalResults,
    };

_$_Title _$$_TitleFromJson(Map<String, dynamic> json) => _$_Title(
      ready: json['ready'] as bool,
      id: json['id'] as String,
      title: json['title'] as String? ?? "",
      altTitles: (json['altTitles'] as List<dynamic>?)
              ?.map((e) => e as String)
              .toList() ??
          const [],
      authors: (json['authors'] as List<dynamic>?)
              ?.map((e) => Artist.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const [],
      artists: (json['artists'] as List<dynamic>?)
              ?.map((e) => Artist.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const [],
      contentRating: json['contentRating'] as String? ?? "",
      createdAt: DateTime.parse(json['createdAt'] as String),
      description: json['description'] as String? ?? "",
      isLocked: json['isLocked'] as bool,
      lastChapter: json['lastChapter'] as String? ?? "",
      lastVolume: json['lastVolume'] as String? ?? "",
      localizedAltTitles: (json['localizedAltTitles'] as List<dynamic>?)
              ?.map((e) => Localized.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const [],
      localizedDescription: Localized.fromJson(
          json['localizedDescription'] as Map<String, dynamic>),
      localizedTitle:
          Localized.fromJson(json['localizedTitle'] as Map<String, dynamic>),
      originalLanguage: json['originalLanguage'] as String? ?? "",
      publicationDemographic: json['publicationDemographic'] as String? ?? "",
      state: json['state'] as String? ?? "",
      status: json['status'] as String? ?? "",
      tags: (json['tags'] as List<dynamic>?)
              ?.map((e) => Tag.fromJson(e as Map<String, dynamic>))
              .toList() ??
          const [],
      updatedAt: DateTime.parse(json['updatedAt'] as String),
      version: json['version'] as int? ?? -1,
      year: json['year'] as int? ?? -1,
      mainCover: MainCover.fromJson(json['mainCover'] as Map<String, dynamic>),
    );

Map<String, dynamic> _$$_TitleToJson(_$_Title instance) => <String, dynamic>{
      'ready': instance.ready,
      'id': instance.id,
      'title': instance.title,
      'altTitles': instance.altTitles,
      'authors': instance.authors,
      'artists': instance.artists,
      'contentRating': instance.contentRating,
      'createdAt': instance.createdAt.toIso8601String(),
      'description': instance.description,
      'isLocked': instance.isLocked,
      'lastChapter': instance.lastChapter,
      'lastVolume': instance.lastVolume,
      'localizedAltTitles': instance.localizedAltTitles,
      'localizedDescription': instance.localizedDescription,
      'localizedTitle': instance.localizedTitle,
      'originalLanguage': instance.originalLanguage,
      'publicationDemographic': instance.publicationDemographic,
      'state': instance.state,
      'status': instance.status,
      'tags': instance.tags,
      'updatedAt': instance.updatedAt.toIso8601String(),
      'version': instance.version,
      'year': instance.year,
      'mainCover': instance.mainCover,
    };

_$_Artist _$$_ArtistFromJson(Map<String, dynamic> json) => _$_Artist(
      id: json['id'] as String,
      biography: Biography.fromJson(json['biography'] as Map<String, dynamic>),
      createdAt: DateTime.parse(json['createdAt'] as String),
      imageUrl: NetworkImage.fromJson(json['imageUrl'] as Map<String, dynamic>),
      mangaIds: (json['mangaIds'] as List<dynamic>?)
              ?.map((e) => e as String)
              .toList() ??
          const [],
      name: json['name'] as String? ?? "",
      updatedAt: DateTime.parse(json['updatedAt'] as String),
    );

Map<String, dynamic> _$$_ArtistToJson(_$_Artist instance) => <String, dynamic>{
      'id': instance.id,
      'biography': instance.biography,
      'createdAt': instance.createdAt.toIso8601String(),
      'imageUrl': instance.imageUrl,
      'mangaIds': instance.mangaIds,
      'name': instance.name,
      'updatedAt': instance.updatedAt.toIso8601String(),
    };

_$_Biography _$$_BiographyFromJson(Map<String, dynamic> json) => _$_Biography();

Map<String, dynamic> _$$_BiographyToJson(_$_Biography instance) =>
    <String, dynamic>{};

_$_Localized _$$_LocalizedFromJson(Map<String, dynamic> json) => _$_Localized(
      locale: json['locale'] as String? ?? "",
      string: json['string'] as String? ?? "",
    );

Map<String, dynamic> _$$_LocalizedToJson(_$_Localized instance) =>
    <String, dynamic>{
      'locale': instance.locale,
      'string': instance.string,
    };

_$_MainCover _$$_MainCoverFromJson(Map<String, dynamic> json) => _$_MainCover(
      id: json['id'] as String? ?? "",
      createdAt: DateTime.parse(json['createdAt'] as String),
      description: json['description'] as String? ?? "",
      image256: NetworkImage.fromJson(json['image256'] as Map<String, dynamic>),
      image512: NetworkImage.fromJson(json['image512'] as Map<String, dynamic>),
      imageSource:
          NetworkImage.fromJson(json['imageSource'] as Map<String, dynamic>),
      locale: json['locale'] as String? ?? "",
      mangaId: json['mangaId'] as String? ?? "",
      updatedAt: DateTime.parse(json['updatedAt'] as String),
      volume: json['volume'] as String? ?? "",
    );

Map<String, dynamic> _$$_MainCoverToJson(_$_MainCover instance) =>
    <String, dynamic>{
      'id': instance.id,
      'createdAt': instance.createdAt.toIso8601String(),
      'description': instance.description,
      'image256': instance.image256,
      'image512': instance.image512,
      'imageSource': instance.imageSource,
      'locale': instance.locale,
      'mangaId': instance.mangaId,
      'updatedAt': instance.updatedAt.toIso8601String(),
      'volume': instance.volume,
    };

_$_Tag _$$_TagFromJson(Map<String, dynamic> json) => _$_Tag(
      id: json['id'] as String,
      name: json['name'] as String? ?? "",
      description: json['description'] ?? "",
      localizedName:
          Localized.fromJson(json['localizedName'] as Map<String, dynamic>),
      localizedDescription: Biography.fromJson(
          json['localizedDescription'] as Map<String, dynamic>),
      group: json['group'] as String? ?? "",
    );

Map<String, dynamic> _$$_TagToJson(_$_Tag instance) => <String, dynamic>{
      'id': instance.id,
      'name': instance.name,
      'description': instance.description,
      'localizedName': instance.localizedName,
      'localizedDescription': instance.localizedDescription,
      'group': instance.group,
    };

_$_NetworkImage _$$_NetworkImageFromJson(Map<String, dynamic> json) =>
    _$_NetworkImage(
      originalUrl: json['originalUrl'] as String? ?? "",
      proxyUrl: json['proxyUrl'] as String? ?? "",
    );

Map<String, dynamic> _$$_NetworkImageToJson(_$_NetworkImage instance) =>
    <String, dynamic>{
      'originalUrl': instance.originalUrl,
      'proxyUrl': instance.proxyUrl,
    };
