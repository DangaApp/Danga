// To parse this JSON data, do
//
//     final mangaTitle = mangaTitleFromJson(jsonString);

import 'package:freezed_annotation/freezed_annotation.dart';
import "package:flutter/foundation.dart";
import 'dart:convert';

part 'MangaTitle.freezed.dart';
part 'MangaTitle.g.dart';

MangaTitle mangaTitleFromJson(String str) =>
    MangaTitle.fromJson(json.decode(str));

String mangaTitleToJson(MangaTitle data) => json.encode(data.toJson());

@freezed
class MangaTitle with _$MangaTitle {
  const factory MangaTitle({
    required List<Title> titles,
    required int totalResults,
  }) = _MangaTitle;

  factory MangaTitle.fromJson(Map<String, dynamic> json) =>
      _$MangaTitleFromJson(json);
}

@freezed
class Title with _$Title {
  const factory Title({
    required bool ready,
    required String id,
    @Default("") String title,
    @Default([]) List<String> altTitles,
    @Default([]) List<Artist> authors,
    @Default([]) List<Artist> artists,
    @Default("") String contentRating,
    required DateTime createdAt,
    @Default("") String description,
    required bool isLocked,
    @Default("") String lastChapter,
    @Default("") String lastVolume,
    @Default([]) List<Localized> localizedAltTitles,
    required Localized localizedDescription,
    required Localized localizedTitle,
    @Default("") String originalLanguage,
    @Default("") String publicationDemographic,
    @Default("") String state,
    @Default("") String status,
    @Default([]) List<Tag> tags,
    required DateTime updatedAt,
    @Default(-1) int version,
    @Default(-1) int year,
    required MainCover mainCover,
  }) = _Title;

  factory Title.fromJson(Map<String, dynamic> json) => _$TitleFromJson(json);
}

@freezed
class Artist with _$Artist {
  const factory Artist({
    required String id,
    required Biography biography,
    required DateTime createdAt,
    required NetworkImage imageUrl,
    @Default([]) List<String> mangaIds,
    @Default("") String name,
    required DateTime updatedAt,
  }) = _Artist;

  factory Artist.fromJson(Map<String, dynamic> json) => _$ArtistFromJson(json);
}

@freezed
class Biography with _$Biography {
  const factory Biography() = _Biography;

  factory Biography.fromJson(Map<String, dynamic> json) =>
      _$BiographyFromJson(json);
}

@freezed
class Localized with _$Localized {
  const factory Localized({
    @Default("") String locale,
    @Default("") String string,
  }) = _Localized;

  factory Localized.fromJson(Map<String, dynamic> json) =>
      _$LocalizedFromJson(json);
}

@freezed
class MainCover with _$MainCover {
  const factory MainCover({
    @Default("") String id,
    required DateTime createdAt,
    @Default("") String description,
    required NetworkImage image256,
    required NetworkImage image512,
    required NetworkImage imageSource,
    @Default("") String locale,
    @Default("") String mangaId,
    required DateTime updatedAt,
    @Default("") String volume,
  }) = _MainCover;

  factory MainCover.fromJson(Map<String, dynamic> json) =>
      _$MainCoverFromJson(json);
}

@freezed
class Tag with _$Tag {
  const factory Tag({
    required String id,
    @Default("") String name,
    @Default("") dynamic description,
    required Localized localizedName,
    required Biography localizedDescription,
    @Default("") String group,
  }) = _Tag;

  factory Tag.fromJson(Map<String, dynamic> json) => _$TagFromJson(json);
}

@freezed
class NetworkImage with _$NetworkImage {
  const factory NetworkImage({
    @Default("") String originalUrl,
    @Default("") String proxyUrl,
  }) = _NetworkImage;

  factory NetworkImage.fromJson(Map<String, dynamic> json) =>
      _$NetworkImageFromJson(json);
}
