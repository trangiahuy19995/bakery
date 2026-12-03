import "package:flutter/material.dart";

void main() => runApp(const SalesSupportApp());

abstract final class AppColors {
  static const brand = Color(0xFF006638);
  static const brandSoft = Color(0xFFD8FFEE);
  static const text = Color(0xFF111418);
  static const textMuted = Color(0xFF6B7280);
  static const border = Color(0xFFD1D8DB);
  static const surface = Color(0xFFFFFFFF);
  static const canvas = Color(0xFFF3F3F3);
  static const disabled = Color(0xFFE5E7EB);
  static const disabledText = Color(0xFF989799);
  static const danger = Color(0xFFDC2626);
}

abstract final class AppSpacing {
  static const xs = 4.0;
  static const sm = 6.0;
  static const md = 8.0;
  static const lg = 12.0;
  static const xl = 16.0;
}

class SalesSupportApp extends StatelessWidget {
  const SalesSupportApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: AppColors.brand,
          primary: AppColors.brand,
          surface: AppColors.surface,
        ),
        scaffoldBackgroundColor: AppColors.canvas,
        fontFamily: "SF Pro Text",
        inputDecorationTheme: const InputDecorationTheme(
          contentPadding: EdgeInsets.symmetric(horizontal: 10, vertical: 10),
          border: OutlineInputBorder(
            borderRadius: BorderRadius.all(Radius.circular(4)),
            borderSide: BorderSide(color: AppColors.border),
          ),
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.all(Radius.circular(4)),
            borderSide: BorderSide(color: AppColors.border),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.all(Radius.circular(4)),
            borderSide: BorderSide(color: AppColors.brand, width: 1.5),
          ),
        ),
        useMaterial3: true,
      ),
      home: const SalesSupportPage(),
    );
  }
}

enum AppButtonVariant { primary, secondary, text }

class AppButton extends StatelessWidget {
  const AppButton({
    required this.label,
    required this.onPressed,
    this.variant = AppButtonVariant.primary,
    this.icon,
    super.key,
  });

  final Widget? icon;
  final String label;
  final VoidCallback? onPressed;
  final AppButtonVariant variant;

  @override
  Widget build(BuildContext context) {
    final child = icon ?? Text(label);
    return switch (variant) {
      AppButtonVariant.primary => FilledButton(
          onPressed: onPressed,
          style: FilledButton.styleFrom(
            minimumSize: const Size.fromHeight(44),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
            disabledBackgroundColor: AppColors.disabled,
            disabledForegroundColor: AppColors.disabledText,
          ),
          child: child,
        ),
      AppButtonVariant.secondary => OutlinedButton(
          onPressed: onPressed,
          style: OutlinedButton.styleFrom(
            minimumSize: const Size(80, 80),
            backgroundColor: AppColors.brandSoft.withValues(alpha: 0.48),
            foregroundColor: AppColors.brand,
            side: const BorderSide(color: AppColors.brand, width: 1.5),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
          ),
          child: child,
        ),
      AppButtonVariant.text => TextButton(onPressed: onPressed, child: child),
    };
  }
}

class AppTextField extends StatelessWidget {
  const AppTextField({
    required this.label,
    this.controller,
    this.enabled = true,
    this.filled = false,
    this.hint,
    this.required = false,
    super.key,
  });

  final TextEditingController? controller;
  final bool enabled;
  final bool filled;
  final String? hint;
  final String label;
  final bool required;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text.rich(
          TextSpan(
            text: label,
            children: [
              if (required)
                const TextSpan(
                  text: "*",
                  style: TextStyle(color: AppColors.danger),
                ),
            ],
          ),
          style: const TextStyle(
            color: AppColors.text,
            fontSize: 12,
            fontWeight: FontWeight.w600,
            height: 16 / 12,
          ),
        ),
        const SizedBox(height: AppSpacing.sm),
        TextField(
          controller: controller,
          enabled: enabled,
          readOnly: filled,
          style: const TextStyle(fontSize: 14, height: 20 / 14),
          decoration: InputDecoration(
            filled: filled,
            fillColor: filled ? AppColors.disabled : AppColors.surface,
            hintText: hint,
          ),
        ),
      ],
    );
  }
}

class PhotoField extends StatelessWidget {
  const PhotoField({
    required this.attached,
    required this.onChanged,
    super.key,
  });

  final bool attached;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text.rich(
          TextSpan(
            text: "Hình ảnh",
            children: [
              TextSpan(text: "*", style: TextStyle(color: AppColors.danger)),
            ],
          ),
          style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
        ),
        const SizedBox(height: AppSpacing.sm),
        if (attached)
          Stack(
            children: [
              Container(
                width: 88,
                height: 88,
                clipBehavior: Clip.antiAlias,
                decoration: BoxDecoration(
                  color: AppColors.brandSoft,
                  borderRadius: BorderRadius.circular(4),
                ),
                child: Image.asset(
                  "assets/product-flour.png",
                  fit: BoxFit.cover,
                ),
              ),
              Positioned(
                top: 3,
                right: 3,
                child: IconButton.filled(
                  onPressed: () => onChanged(false),
                  padding: EdgeInsets.zero,
                  constraints: const BoxConstraints.tightFor(width: 22, height: 22),
                  style: IconButton.styleFrom(backgroundColor: AppColors.danger),
                  icon: const Icon(Icons.close, size: 15),
                ),
              ),
            ],
          )
        else
          AppButton(
            label: "Thêm hình ảnh",
            onPressed: () => onChanged(true),
            variant: AppButtonVariant.secondary,
            icon: const Icon(Icons.add_a_photo_outlined, size: 24),
          ),
      ],
    );
  }
}

class ProductData {
  const ProductData(this.code, this.name, this.total, this.unit);

  final String code;
  final String name;
  final String total;
  final String unit;
}

class SalesSupportPage extends StatefulWidget {
  const SalesSupportPage({super.key});

  @override
  State<SalesSupportPage> createState() => _SalesSupportPageState();
}

class _SalesSupportPageState extends State<SalesSupportPage> {
  static const products = [
    ProductData("123456", "Bột mì la bàn nâu 40kg", "30", "Thùng"),
    ProductData("234567", "Bột mì la bàn nâu 20kg", "30", "Thùng"),
    ProductData("345678", "Bột mì la bàn trắng", "30", "Thùng"),
  ];

  final photos = List<bool>.filled(products.length, false);

  bool get complete => photos.every((attached) => attached);

  Future<void> confirmSubmission() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text(
          "Bạn có chắc muốn ?",
          textAlign: TextAlign.center,
        ),
        content: const Text(
          "Ghi nhận chương trình hỗ trợ bán hàng",
          textAlign: TextAlign.center,
        ),
        actions: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AppButton(
                label: "Xác nhận",
                onPressed: () => Navigator.pop(context, true),
              ),
              const SizedBox(height: AppSpacing.md),
              AppButton(
                label: "Hủy",
                onPressed: () => Navigator.pop(context, false),
                variant: AppButtonVariant.text,
              ),
            ],
          ),
        ],
      ),
    );
    if (confirmed == true && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text("Đã ghi nhận chương trình hỗ trợ bán hàng.")),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: AppColors.surface,
        leading: const BackButton(),
        title: const Text(
          "Ghi nhận CT hỗ trợ bán hàng",
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w500),
        ),
        centerTitle: true,
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView(
              children: [
                const Padding(
                  padding: EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                  child: Text(
                    "Chương trình khuyến mãi kèm hàng bán",
                    style: TextStyle(
                      color: AppColors.textMuted,
                      fontSize: 11,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
                for (var index = 0; index < products.length; index++)
                  ProductAccordion(
                    product: products[index],
                    attached: photos[index],
                    onPhotoChanged: (value) =>
                        setState(() => photos[index] = value),
                  ),
              ],
            ),
          ),
          DecoratedBox(
            decoration: const BoxDecoration(
              color: AppColors.surface,
              boxShadow: [
                BoxShadow(
                  color: Color(0x1A000000),
                  offset: Offset(0, -1),
                  blurRadius: 8,
                ),
              ],
            ),
            child: SafeArea(
              top: false,
              minimum: const EdgeInsets.all(16),
              child: AppButton(
                label: "Gửi",
                onPressed: complete ? confirmSubmission : null,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class ProductAccordion extends StatefulWidget {
  const ProductAccordion({
    required this.product,
    required this.attached,
    required this.onPhotoChanged,
    super.key,
  });

  final bool attached;
  final ValueChanged<bool> onPhotoChanged;
  final ProductData product;

  @override
  State<ProductAccordion> createState() => _ProductAccordionState();
}

class _ProductAccordionState extends State<ProductAccordion> {
  bool customerReceived = false;

  @override
  Widget build(BuildContext context) {
    return ExpansionTile(
      initiallyExpanded: true,
      backgroundColor: AppColors.surface,
      collapsedBackgroundColor: AppColors.surface,
      shape: const Border(bottom: BorderSide(color: Color(0xFFEFEFEF))),
      collapsedShape: const Border(bottom: BorderSide(color: Color(0xFFEFEFEF))),
      title: Text(
        "${widget.product.code.substring(0, 4)}- ${widget.product.name}",
        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
      ),
      children: [
        Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            children: [
              AppTextField(
                controller: TextEditingController(text: widget.product.code),
                filled: true,
                label: "Mã sản phẩm",
                required: true,
              ),
              const SizedBox(height: AppSpacing.xl),
              AppTextField(
                controller: TextEditingController(text: widget.product.name),
                filled: true,
                label: "Tên sản phẩm",
                required: true,
              ),
              const SizedBox(height: AppSpacing.xl),
              CheckboxListTile(
                contentPadding: EdgeInsets.zero,
                controlAffinity: ListTileControlAffinity.leading,
                dense: true,
                title: const Text(
                  "Khách hàng đã nhận khuyến mãi",
                  style: TextStyle(fontSize: 12),
                ),
                value: customerReceived,
                onChanged: (value) =>
                    setState(() => customerReceived = value ?? false),
              ),
              AppTextField(
                enabled: customerReceived,
                hint: "Nhập số lượng khuyến mãi chưa nhận",
                label: "Số lượng khuyến mãi chưa nhận",
                required: true,
              ),
              const SizedBox(height: AppSpacing.xl),
              AppTextField(
                enabled: customerReceived,
                hint: "Nhập số lượng khuyến mãi đã nhận",
                label: "Số lượng khuyến mãi đã nhận",
                required: true,
              ),
              const SizedBox(height: AppSpacing.xl),
              AppTextField(
                controller: TextEditingController(text: widget.product.total),
                filled: true,
                label: "Tổng số lượng khuyến mãi từng khách hàng",
                required: true,
              ),
              const SizedBox(height: AppSpacing.xl),
              AppTextField(
                controller: TextEditingController(text: widget.product.unit),
                filled: true,
                label: "Đơn vị",
                required: true,
              ),
              const SizedBox(height: AppSpacing.xl),
              Align(
                alignment: Alignment.centerLeft,
                child: PhotoField(
                  attached: widget.attached,
                  onChanged: widget.onPhotoChanged,
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}
