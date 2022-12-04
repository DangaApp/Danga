import 'package:flutter/material.dart';

import '../../../models/http_response.dart';
import '../../widgets/discoverPhoto.dart';
import '../../../providers/connections.dart';

class LibraryPage extends StatelessWidget {
  const LibraryPage({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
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
          ),
        ),
      ]),
    );
  }
}
