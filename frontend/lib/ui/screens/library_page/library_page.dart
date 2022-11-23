import 'package:flutter/material.dart';
import 'package:multi_select_flutter/multi_select_flutter.dart';

import '../../widgets/mangaPhoto.dart';

class LibraryPage extends StatelessWidget {
  const LibraryPage({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    List<MangaPhoto> photos = List.filled(
        100,
        MangaPhoto(
          onPress: () {},
        ));
    return Container(
      child: Column(children: [
        Expanded(
          flex: 1,
          child: Container(
            padding: EdgeInsets.only(top: 10, left: 10),
            color: Colors.red,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                TextButton(
                  child: Text("View"),
                  onPressed: () {},
                ),
                TextButton(
                  child: Text("Filter"),
                  onPressed: () {},
                ),
                TextButton(
                  child: Text("Sort"),
                  onPressed: () {},
                ),
                const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 10),
                )
              ],
            ),
          ),
        ),
        Expanded(
          flex: 19,
          child: Container(
            color: Colors.green,
            child: GridView.count(
              crossAxisCount: 10,
              children: photos,
              crossAxisSpacing: 20,
              mainAxisSpacing: 20,
              padding: const EdgeInsets.all(20),
              childAspectRatio: 3 / 4,
            ),
          ),
        ),
      ]),
    );
  }
}
