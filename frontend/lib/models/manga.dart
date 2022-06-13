import './mangaDetails.dart';

class Manga {
  final String id;
  final String url;
  final String title;
  final String coverImageUrl;
  late MangaDetails mangaDetails;

  Manga(
    this.id,
    this.url,
    this.title,
    this.coverImageUrl,
    authors,
    genres,
    releaseDate,
    status,
    description,
  ) {
    mangaDetails =
        MangaDetails(authors, genres, releaseDate, status, description);
  }
}
