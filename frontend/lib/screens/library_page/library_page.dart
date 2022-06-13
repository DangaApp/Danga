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

    List<MultiSelectItem<String>> sourceOptions = [
      MultiSelectItem<String>("MangaLife", "Manga 4 Life"),
      MultiSelectItem<String>("MangaDex", "Manga Dex"),
      MultiSelectItem<String>("SomethingElse", "Something Else"),
    ];
    return Container(
      child: Column(children: [
        Expanded(
          flex: 1,
          child: Container(
            padding: EdgeInsets.only(top: 10, left: 10),
            color: Colors.red,
            child: Row(
              children: [
                MultiSelectDialogField(
                  items: sourceOptions,
                  onConfirm: (List<String> list) {},
                  buttonText: Text("Sources"),
                  dialogWidth: MediaQuery.of(context).size.width * .15,
                  dialogHeight: MediaQuery.of(context).size.height * .4,
                  backgroundColor: Colors.purple,
                ),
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
