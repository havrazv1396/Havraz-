import 'package:flutter_test/flutter_test.dart';
import 'package:hooraz/main.dart';

void main() {
  testWidgets('shows Supabase setup instructions before configuration', (tester) async {
    await tester.pumpWidget(const HoorazApp(configured: false));
    expect(find.textContaining('اتصال Supabase تنظیم نشده است'), findsOneWidget);
  });
}
