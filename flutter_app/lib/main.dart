import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

const url = String.fromEnvironment('SUPABASE_URL');
const anonKey = String.fromEnvironment('SUPABASE_ANON_KEY');

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final configured = url.startsWith('https://') && url.contains('.supabase.co') && anonKey.isNotEmpty;
  if (configured) await Supabase.initialize(url: url, anonKey: anonKey);
  runApp(HoorazApp(configured: configured));
}

class HoorazApp extends StatelessWidget {
  final bool configured;
  const HoorazApp({super.key, required this.configured});
  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'Hooraz', debugShowCheckedModeBanner: false,
    theme: ThemeData(useMaterial3: true, colorScheme: ColorScheme.fromSeed(seedColor: Colors.teal)),
    locale: const Locale('fa', 'IR'), supportedLocales: const [Locale('fa', 'IR')],
    localizationsDelegates: const [GlobalMaterialLocalizations.delegate, GlobalWidgetsLocalizations.delegate, GlobalCupertinoLocalizations.delegate],
    builder: (context, child) => Directionality(textDirection: TextDirection.rtl, child: child ?? const SizedBox()),
    home: configured ? const Gate() : const ConfigPage(),
  );
}
class ConfigPage extends StatelessWidget {
  const ConfigPage({super.key});
  @override
  Widget build(BuildContext context) => const Scaffold(body: Center(child: Padding(
    padding: EdgeInsets.all(24), child: Text('اتصال Supabase تنظیم نشده است. هنگام ساخت، SUPABASE_URL و SUPABASE_ANON_KEY را وارد کنید. هرگز service_role را داخل برنامه قرار ندهید.', textAlign: TextAlign.center))));
}
class Gate extends StatelessWidget {
  const Gate({super.key});
  @override
  Widget build(BuildContext context) => Supabase.instance.client.auth.currentSession == null ? const LoginPage() : const HomePage();
}
class LoginPage extends StatefulWidget {
  const LoginPage({super.key});
  @override
  State<LoginPage> createState() => _LoginPageState();
}
class _LoginPageState extends State<LoginPage> {
  final email = TextEditingController(), password = TextEditingController();
  bool busy = false, signup = false;
  void say(String s) { if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(s))); }
  Future<void> submit() async {
    if (email.text.trim().isEmpty || password.text.length < 8) { say('ایمیل و رمز عبور حداقل ۸ کاراکتری را وارد کنید.'); return; }
    setState(() => busy = true);
    try {
      final auth = Supabase.instance.client.auth;
      if (signup) {
        await auth.signUp(email: email.text.trim(), password: password.text);
        say('درخواست ثبت‌نام ارسال شد؛ در صورت فعال بودن تأیید ایمیل، ایمیل خود را بررسی کنید.');
        if (mounted) setState(() => signup = false);
      } else {
        await auth.signInWithPassword(email: email.text.trim(), password: password.text);
        if (mounted) Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const HomePage()));
      }
    } on AuthException catch (e) { say(e.message); }
    catch (e) { say('خطا: $e'); }
    finally { if (mounted) setState(() => busy = false); }
  }
  @override
  void dispose() { email.dispose(); password.dispose(); super.dispose(); }
  @override
  Widget build(BuildContext context) => Scaffold(body: SafeArea(child: ListView(padding: const EdgeInsets.all(24), children: [
    const SizedBox(height: 50), const Icon(Icons.work_outline, size: 72, color: Colors.teal),
    const Center(child: Text('هوراز', style: TextStyle(fontSize: 28, fontWeight: FontWeight.bold))),
    const SizedBox(height: 32),
    TextField(controller: email, keyboardType: TextInputType.emailAddress, decoration: const InputDecoration(labelText: 'ایمیل', border: OutlineInputBorder())),
    const SizedBox(height: 14),
    TextField(controller: password, obscureText: true, decoration: const InputDecoration(labelText: 'رمز عبور (حداقل ۸ کاراکتر)', border: OutlineInputBorder())),
    const SizedBox(height: 20),
    FilledButton(onPressed: busy ? null : submit, child: busy ? const CircularProgressIndicator() : Text(signup ? 'ثبت‌نام' : 'ورود')),
    TextButton(onPressed: busy ? null : () => setState(() => signup = !signup), child: Text(signup ? 'ورود به حساب' : 'ایجاد حساب')),
  ])));
}
class Opportunity {
  final String id, title;
  final String? description, category, requirements, payoutInfo, sourceUrl;
  Opportunity.fromJson(Map<String, dynamic> j) : id = j['id'].toString(), title = j['title'] as String,
    description = j['description'] as String?, category = j['category'] as String?,
    requirements = j['requirements'] as String?, payoutInfo = j['payout_info'] as String?, sourceUrl = j['source_url'] as String?;
}
class Activity {
  final String id, opportunityId, status;
  Activity.fromJson(Map<String, dynamic> j) : id = j['id'].toString(), opportunityId = j['opportunity_id'].toString(), status = j['status'] as String;
}
class HomePage extends StatefulWidget {
  const HomePage({super.key});
  @override
  State<HomePage> createState() => _HomePageState();
}
class _HomePageState extends State<HomePage> {
  List<Opportunity> rows = [];
  bool busy = true; String? error;
  @override
  void initState() { super.initState(); load(); }
  Future<void> load() async {
    setState(() { busy = true; error = null; });
    try {
      final data = await Supabase.instance.client.from('opportunities').select().eq('is_active', true).order('created_at', ascending: false);
      if (!mounted) return;
      setState(() { rows = (data as List).map((e) => Opportunity.fromJson(e as Map<String, dynamic>)).toList(); busy = false; });
    } catch (e) { if (mounted) setState(() { error = 'دریافت فرصت‌ها ناموفق بود: $e'; busy = false; }); }
  }
  @override
  Widget build(BuildContext context) {
    Widget content;
    if (busy) {
      content = const Center(child: CircularProgressIndicator());
    } else if (error != null) {
      content = Center(child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Text(error!),
          const SizedBox(height: 12),
          ElevatedButton(onPressed: load, child: const Text('تلاش مجدد')),
        ]),
      ));
    } else if (rows.isEmpty) {
      content = RefreshIndicator(
        onRefresh: load,
        child: ListView(physics: const AlwaysScrollableScrollPhysics(), children: const [
          SizedBox(height: 180),
          Center(child: Text('فعلاً فرصتی ثبت نشده است.')),
        ]),
      );
    } else {
      content = RefreshIndicator(
        onRefresh: load,
        child: ListView.builder(
          physics: const AlwaysScrollableScrollPhysics(),
          itemCount: rows.length,
          itemBuilder: (context, index) {
            final op = rows[index];
            return Card(
              margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              child: ListTile(
                leading: const CircleAvatar(child: Icon(Icons.work_outline)),
                title: Text(op.title),
                subtitle: Text(op.category ?? 'بدون دسته‌بندی'),
                trailing: const Icon(Icons.chevron_left),
                onTap: () => Navigator.push(
                  context,
                  MaterialPageRoute(builder: (_) => DetailPage(op: op)),
                ),
              ),
            );
          },
        ),
      );
    }
    return Scaffold(
      appBar: AppBar(
        title: const Text('فرصت‌های هوراز'),
        actions: [
          IconButton(onPressed: load, icon: const Icon(Icons.refresh)),
          IconButton(
            onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const ProfilePage())),
            icon: const Icon(Icons.person_outline),
          ),
        ],
      ),
      body: content,
    );
  }
}
class DetailPage extends StatefulWidget {
  final Opportunity op;
  const DetailPage({super.key, required this.op});
  @override
  State<DetailPage> createState() => _DetailPageState();
}
class _DetailPageState extends State<DetailPage> {
  bool busy = false;
  Future<void> start() async {
    final user = Supabase.instance.client.auth.currentUser;
    if (user == null) return;
    setState(() => busy = true);
    try {
      await Supabase.instance.client.from('activities').insert({'user_id': user.id, 'opportunity_id': widget.op.id, 'status': 'in_progress'});
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('فعالیت در حساب شما ثبت شد.')));
    } catch (e) { if (mounted) ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('ثبت ناموفق بود: $e'))); }
    finally { if (mounted) setState(() => busy = false); }
  }
  Widget field(String title, String? value) => Padding(padding: const EdgeInsets.only(bottom: 14), child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
    Text(title, style: const TextStyle(fontWeight: FontWeight.bold)), const SizedBox(height: 4), SelectableText(value?.isNotEmpty == true ? value! : '—')
  ]));
  @override
  Widget build(BuildContext context) { final op = widget.op; return Scaffold(appBar: AppBar(title: Text(op.title)), body: ListView(padding: const EdgeInsets.all(16), children: [
    if (op.category != null) Align(alignment: Alignment.centerRight, child: Chip(label: Text(op.category!))),
    field('توضیحات', op.description), field('پیش‌نیازها', op.requirements), field('اطلاعات پاداش', op.payoutInfo), field('منبع', op.sourceUrl),
    const Text('هوراز انجام خودکار فعالیت یا پرداخت پاداش را تضمین نمی‌کند. شرایط سرویس منبع را پیش از شرکت بررسی کنید.', style: TextStyle(color: Colors.grey)),
    const SizedBox(height: 16), FilledButton.icon(onPressed: busy ? null : start, icon: const Icon(Icons.play_arrow), label: Text(busy ? 'در حال ثبت…' : 'ثبت شروع فعالیت')),
  ])); }
}
class ProfilePage extends StatefulWidget {
  const ProfilePage({super.key});
  @override
  State<ProfilePage> createState() => _ProfilePageState();
}
class _ProfilePageState extends State<ProfilePage> {
  List<Activity> rows = []; bool busy = true;
  @override
  void initState() { super.initState(); load(); }
  Future<void> load() async {
    try {
      final data = await Supabase.instance.client.from('activities').select().order('created_at', ascending: false);
      if (!mounted) return;
      setState(() { rows = (data as List).map((e) => Activity.fromJson(e as Map<String, dynamic>)).toList(); busy = false; });
    } catch (_) { if (mounted) setState(() => busy = false); }
  }
  Future<void> logout() async {
    await Supabase.instance.client.auth.signOut();
    if (mounted) Navigator.pushAndRemoveUntil(context, MaterialPageRoute(builder: (_) => const Gate()), (_) => false);
  }
  @override
  Widget build(BuildContext context) {
    final user = Supabase.instance.client.auth.currentUser;
    return Scaffold(appBar: AppBar(title: const Text('پروفایل'), actions: [IconButton(onPressed: logout, icon: const Icon(Icons.logout))]),
      body: Column(children: [
        ListTile(leading: const CircleAvatar(child: Icon(Icons.person)), title: Text(user?.email ?? 'کاربر'), subtitle: const Text('حساب کاربری')),
        const Divider(), const Padding(padding: EdgeInsets.all(12), child: Align(alignment: Alignment.centerRight, child: Text('فعالیت‌های من'))),
        Expanded(child: busy ? const Center(child: CircularProgressIndicator()) : rows.isEmpty ? const Center(child: Text('هنوز فعالیتی ثبت نشده است.')) : ListView.builder(
          itemCount: rows.length, itemBuilder: (_, i) { final a = rows[i]; final id = a.opportunityId; return ListTile(leading: const Icon(Icons.history), title: Text('فرصت ${id.substring(0, id.length > 8 ? 8 : id.length)}'), subtitle: Text(a.status == 'in_progress' ? 'در حال انجام' : a.status)); })),
      ]));
  }
}
