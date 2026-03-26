export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  categoryId: string;
  type: 'meat' | 'ready_food';
  unit: string;
  minWeight: number;
  weightStep: number;
  cutOptions?: string[];
  origin?: string;
  prepTime?: number;
  spiceLevel?: string[];
  isAvailable: boolean;
  description?: string;
  emoji: string;
}

export interface Category {
  id: string;
  name: string;
  type: 'meat' | 'ready_food';
  emoji: string;
  sortOrder: number;
}

export const meatCategories: Category[] = [
  { id: 'beef', name: 'لحوم بقري', type: 'meat', emoji: '🥩', sortOrder: 1 },
  { id: 'lamb', name: 'لحوم ضاني', type: 'meat', emoji: '🍖', sortOrder: 2 },
  { id: 'poultry', name: 'طيور ودواجن', type: 'meat', emoji: '🍗', sortOrder: 3 },
  { id: 'grill_ready', name: 'جاهز للشواء', type: 'meat', emoji: '🔥', sortOrder: 4 },
  { id: 'fry_ready', name: 'جاهز للتحمير', type: 'meat', emoji: '🍳', sortOrder: 5 },
];

export const foodCategories: Category[] = [
  { id: 'soups', name: 'الشوربات', type: 'ready_food', emoji: '🍲', sortOrder: 1 },
  { id: 'cold_appetizers', name: 'مقبلات باردة', type: 'ready_food', emoji: '🥗', sortOrder: 2 },
  { id: 'hot_appetizers', name: 'مقبلات ساخنة', type: 'ready_food', emoji: '🔥', sortOrder: 3 },
  { id: 'mahashi', name: 'المحاشي', type: 'ready_food', emoji: '🫔', sortOrder: 4 },
  { id: 'tawagen', name: 'الطواجن', type: 'ready_food', emoji: '🍲', sortOrder: 5 },
  { id: 'fatta', name: 'الفتة', type: 'ready_food', emoji: '🍚', sortOrder: 6 },
  { id: 'poultry_food', name: 'دواجن وطيور', type: 'ready_food', emoji: '🍗', sortOrder: 7 },
  { id: 'special', name: 'أطباق خاصة', type: 'ready_food', emoji: '⭐', sortOrder: 8 },
  { id: 'grills', name: 'المشاوي', type: 'ready_food', emoji: '🥩', sortOrder: 9 },
  { id: 'sandwiches', name: 'ساندوتشات', type: 'ready_food', emoji: '🥪', sortOrder: 10 },
  { id: 'savory_pastry', name: 'فطير حادق', type: 'ready_food', emoji: '🥧', sortOrder: 11 },
  { id: 'sweet_pastry', name: 'فطير حلو', type: 'ready_food', emoji: '🍰', sortOrder: 12 },
  { id: 'savory_crepe', name: 'كريب حادق', type: 'ready_food', emoji: '🫓', sortOrder: 13 },
  { id: 'sweet_crepe', name: 'كريب حلو', type: 'ready_food', emoji: '🍫', sortOrder: 14 },
  { id: 'pizza', name: 'بيتزا', type: 'ready_food', emoji: '🍕', sortOrder: 15 },
];

export const cutOptions = [
  'مفروم ناعم',
  'مفروم خشن',
  'شرائح سميكة',
  'شرائح رفيعة',
  'مكعبات',
  'كامل بدون تقطيع',
];

export const meatProducts: Product[] = [
  // لحوم بقري
  { id: 'bf_01', name: 'فيليه أستيك', price: 115, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🥩', description: 'أفخم قطعة لحم بقري - فيليه أستيك طازج عالي الجودة' },
  { id: 'bf_02', name: 'انتركوت', price: 75, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🥩', description: 'انتركوت بقري طازج ممتاز للشوي' },
  { id: 'bf_03', name: 'ريب أي', price: 75, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🥩', description: 'ريب أي بقري طازج بتشحيم مثالي' },
  { id: 'bf_04', name: 'مكعبات لحم بقري', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'مكعبات لحم بقري طازجة مثالية للطبخ' },
  { id: 'bf_05', name: 'لحم مفروم بقري', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['مفروم ناعم', 'مفروم خشن'], origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'لحم مفروم بقري طازج - مفروم أمامك' },
  { id: 'bf_06', name: 'روستو بقري', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'قطعة روستو بقري فاخرة' },
  { id: 'bf_07', name: 'بيكاتا بقري', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'شرائح بيكاتا بقري طازجة' },
  { id: 'bf_08', name: 'بيف استروجانوف', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'شرائح لحم بقري مقطعة خصيصاً للاستروجانوف' },
  { id: 'bf_09', name: 'شاورما لحم بقري', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['شرائح رفيعة'], origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'شرائح شاورما لحم بقري متبلة' },
  { id: 'bf_10', name: 'بوفتيك بقري', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'بوفتيك بقري طازج' },
  { id: 'bf_11', name: 'موزة بقري بدون عظم', price: 60, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🍖', description: 'موزة بقري بدون عظم - مثالية للطبخ البطيء' },
  { id: 'bf_12', name: 'موزة بقري بالعظم', price: 58, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🍖', description: 'موزة بقري بالعظم - نكهة غنية' },
  { id: 'bf_13', name: 'كبدة بقري شرائح', price: 58, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['شرائح سميكة', 'شرائح رفيعة', 'مكعبات'], origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'كبدة بقري طازجة مقطعة شرائح' },
  { id: 'bf_14', name: 'كبدة إسكندراني', price: 58, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['مكعبات'], origin: 'برازيلي', isAvailable: true, emoji: '🥩', description: 'كبدة إسكندراني متبلة بالطريقة المصرية الأصيلة' },
  { id: 'bf_15', name: 'عكاوي بقري', price: 58, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['كامل بدون تقطيع'], origin: 'برازيلي', isAvailable: true, emoji: '🍖', description: 'عكاوي بقري طازجة' },
  { id: 'bf_16', name: 'رقبة بتلو', price: 42, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'برازيلي', isAvailable: true, emoji: '🍖', description: 'رقبة بتلو طرية ولذيذة' },
  { id: 'bf_17', name: 'كوارع بقري', price: 35, category: 'لحوم بقري', categoryId: 'beef', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['كامل بدون تقطيع'], origin: 'برازيلي', isAvailable: true, emoji: '🦴', description: 'كوارع بقري طازجة' },

  // لحوم ضاني
  { id: 'lb_01', name: 'ريش ضاني نعيمي', price: 115, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'إماراتي', isAvailable: true, emoji: '🍖', description: 'ريش ضاني نعيمي فاخرة' },
  { id: 'lb_02', name: 'خروف نعيمي بدون عظم', price: 79, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'إماراتي', isAvailable: true, emoji: '🍖', description: 'لحم خروف نعيمي مخلي من العظم' },
  { id: 'lb_03', name: 'موزة ضاني نعيمي', price: 69, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'إماراتي', isAvailable: true, emoji: '🍖', description: 'موزة ضاني نعيمي طرية' },
  { id: 'lb_04', name: 'كتف/فخذة/رقبة نعيمي', price: 68, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'إماراتي', isAvailable: true, emoji: '🍖', description: 'قطعيات متنوعة من الخروف النعيمي' },
  { id: 'lb_05', name: 'ريش ضاني أسترالي', price: 115, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🍖', description: 'ريش ضاني أسترالي ممتازة' },
  { id: 'lb_06', name: 'لحم أسترالي بدون عظم', price: 70, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🍖', description: 'لحم ضاني أسترالي مخلي' },
  { id: 'lb_07', name: 'موزة ضاني أسترالي', price: 60, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🍖', description: 'موزة ضاني أسترالي' },
  { id: 'lb_08', name: 'فخذة/كتف/رقبة أسترالي', price: 58, category: 'لحوم ضاني', categoryId: 'lamb', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions, origin: 'أسترالي', isAvailable: true, emoji: '🍖', description: 'قطعيات ضاني أسترالي متنوعة' },

  // طيور ودواجن
  { id: 'pt_01', name: 'دجاج كامل فريش', price: 25, category: 'طيور ودواجن', categoryId: 'poultry', type: 'meat', unit: 'كجم', minWeight: 1, weightStep: 0.5, cutOptions: ['كامل بدون تقطيع', 'مقطع أرباع', 'مقطع أنصاف'], isAvailable: true, emoji: '🍗', description: 'دجاج كامل طازج فريش' },
  { id: 'pt_02', name: 'صدور دجاج مخلية', price: 45, category: 'طيور ودواجن', categoryId: 'poultry', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, cutOptions: ['شرائح', 'مكعبات', 'كامل'], isAvailable: true, emoji: '🍗', description: 'صدور دجاج مخلية طازجة' },
  { id: 'pt_03', name: 'ديك رومي مصري', price: 47, category: 'طيور ودواجن', categoryId: 'poultry', type: 'meat', unit: 'كجم', minWeight: 1, weightStep: 0.5, cutOptions: ['كامل بدون تقطيع'], isAvailable: true, emoji: '🦃', description: 'ديك رومي مصري بلدي' },
  { id: 'pt_04', name: 'أرنب بلدي مصري', price: 46, category: 'طيور ودواجن', categoryId: 'poultry', type: 'meat', unit: 'كجم', minWeight: 1, weightStep: 0.5, cutOptions: ['كامل بدون تقطيع', 'مقطع'], isAvailable: true, emoji: '🐰', description: 'أرنب بلدي مصري طازج' },
  { id: 'pt_05', name: 'بط بلدي مصري', price: 45, category: 'طيور ودواجن', categoryId: 'poultry', type: 'meat', unit: 'كجم', minWeight: 1, weightStep: 0.5, cutOptions: ['كامل بدون تقطيع'], isAvailable: true, emoji: '🦆', description: 'بط بلدي مصري طازج' },
  { id: 'pt_06', name: 'جوز حمام مصري', price: 10, category: 'طيور ودواجن', categoryId: 'poultry', type: 'meat', unit: 'حبة', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🕊️', description: 'حمام مصري بلدي طازج' },

  // جاهز للشواء
  { id: 'rg_01', name: 'برجر واجيو متبل', price: 80, category: 'جاهز للشواء', categoryId: 'grill_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🍔', description: 'برجر واجيو متبل جاهز للشوي' },
  { id: 'rg_02', name: 'كباب متبل', price: 100, category: 'جاهز للشواء', categoryId: 'grill_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🍢', description: 'كباب متبل على أصوله المصرية' },
  { id: 'rg_03', name: 'سجق متبل', price: 58, category: 'جاهز للشواء', categoryId: 'grill_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🌭', description: 'سجق شرقي متبل جاهز للشوي' },
  { id: 'rg_04', name: 'كفتة متبلة', price: 58, category: 'جاهز للشواء', categoryId: 'grill_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🍢', description: 'كفتة متبلة على الطريقة المصرية' },
  { id: 'rg_05', name: 'شيش طاووق متبل', price: 45, category: 'جاهز للشواء', categoryId: 'grill_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🍗', description: 'شيش طاووق متبل جاهز للشوي' },
  { id: 'rg_06', name: 'رغيف حواوشي بلدي', price: 13, category: 'جاهز للشواء', categoryId: 'grill_ready', type: 'meat', unit: 'رغيف', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🫓', description: 'رغيف حواوشي بلدي طازج' },

  // جاهز للتحمير
  { id: 'rf_01', name: 'إسكالوب لحمة', price: 60, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🍖', description: 'إسكالوب لحمة جاهز للتحمير' },
  { id: 'rf_02', name: 'كبدة بالرده', price: 60, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🥩', description: 'كبدة بالردة جاهزة للقلي' },
  { id: 'rf_03', name: 'ممبار نيل جورميه', price: 60, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🌭', description: 'ممبار محشي على طريقة النيل جورميه' },
  { id: 'rf_04', name: 'كفتة رز نيل جورميه', price: 48, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'صحن', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🍚', description: 'كفتة أرز على طريقة النيل جورميه' },
  { id: 'rf_05', name: 'جوز حمام محشي فريك', price: 75, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'جوز', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🕊️', description: 'حمام محشي فريك جاهز للتحمير' },
  { id: 'rf_06', name: 'جوز حمام محشي أرز', price: 73, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'جوز', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🕊️', description: 'حمام محشي أرز جاهز للتحمير' },
  { id: 'rf_07', name: 'شاورما دجاج متبلة', price: 45, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🌯', description: 'شاورما دجاج متبلة جاهزة للطبخ' },
  { id: 'rf_08', name: 'فرخة محشية أرز', price: 35, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'فرخة', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🍗', description: 'دجاجة كاملة محشية أرز جاهزة للفرن' },
  { id: 'rf_09', name: 'كبيبة شامي', price: 55, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'كجم', minWeight: 0.5, weightStep: 0.25, isAvailable: true, emoji: '🧆', description: 'كبيبة شامي جاهزة للقلي' },
  { id: 'rf_10', name: 'سمبوسة لحم/جبن', price: 40, category: 'جاهز للتحمير', categoryId: 'fry_ready', type: 'meat', unit: 'علبة', minWeight: 1, weightStep: 1, isAvailable: true, emoji: '🥟', description: 'سمبوسة محشية لحم أو جبن' },
];

export const readyFoodProducts: Product[] = [
  // الشوربات
  { id: 'sp_01', name: 'شوربة لسان عصفور', price: 15, category: 'الشوربات', categoryId: 'soups', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍲', description: 'شوربة لسان عصفور مصرية أصيلة' },
  { id: 'sp_02', name: 'شوربة عدس', price: 15, category: 'الشوربات', categoryId: 'soups', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍲', description: 'شوربة عدس مصرية بالكمون والليمون' },
  { id: 'sp_03', name: 'شوربة كوارع', price: 25, category: 'الشوربات', categoryId: 'soups', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍲', description: 'شوربة كوارع غنية ولذيذة' },

  // مقبلات باردة
  { id: 'ap_01', name: 'سلطة بلدي', price: 15, category: 'مقبلات باردة', categoryId: 'cold_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥗', description: 'سلطة خضار طازجة على الطريقة المصرية' },
  { id: 'ap_02', name: 'حمص', price: 18, category: 'مقبلات باردة', categoryId: 'cold_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 5, isAvailable: true, emoji: '🫘', description: 'حمص بالطحينة كريمي ولذيذ' },
  { id: 'ap_03', name: 'بابا غنوج', price: 18, category: 'مقبلات باردة', categoryId: 'cold_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 5, isAvailable: true, emoji: '🍆', description: 'بابا غنوج بالطحينة والثوم' },
  { id: 'ap_04', name: 'طحينة', price: 15, category: 'مقبلات باردة', categoryId: 'cold_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 5, isAvailable: true, emoji: '🥣', description: 'طحينة كريمية طازجة' },
  { id: 'ap_05', name: 'تومية', price: 16, category: 'مقبلات باردة', categoryId: 'cold_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 5, isAvailable: true, emoji: '🧄', description: 'تومية مصرية بالليمون' },

  // مقبلات ساخنة
  { id: 'ap_06', name: 'كبدة إسكندراني', price: 29, category: 'مقبلات ساخنة', categoryId: 'hot_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🔥', description: 'كبدة إسكندراني بالفلفل الحار' },
  { id: 'ap_07', name: 'سجق إسكندراني', price: 29, category: 'مقبلات ساخنة', categoryId: 'hot_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🌶️', description: 'سجق إسكندراني حار ولذيذ' },
  { id: 'ap_08', name: 'بطاطس مقلية', price: 10, category: 'مقبلات ساخنة', categoryId: 'hot_appetizers', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🍟', description: 'بطاطس مقلية مقرمشة' },

  // المحاشي
  { id: 'mh_01', name: 'محاشي مشكلة (طبق)', price: 40, category: 'المحاشي', categoryId: 'mahashi', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🫔', description: 'تشكيلة محاشي مصرية متنوعة' },
  { id: 'mh_02', name: 'محاشي مشكلة (1 كيلو)', price: 70, category: 'المحاشي', categoryId: 'mahashi', type: 'ready_food', unit: 'كجم', minWeight: 1, weightStep: 0.5, prepTime: 25, isAvailable: true, emoji: '🫔', description: 'كيلو محاشي مشكلة مصرية' },
  { id: 'mh_03', name: 'ممبار', price: 40, category: 'المحاشي', categoryId: 'mahashi', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🌭', description: 'ممبار مصري محشي ومقلي' },
  { id: 'mh_04', name: 'ورق عنب محشي', price: 30, category: 'المحاشي', categoryId: 'mahashi', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍃', description: 'ورق عنب محشي بالأرز واللحم' },
  { id: 'mh_05', name: 'ورق كرنب محشي', price: 30, category: 'المحاشي', categoryId: 'mahashi', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🥬', description: 'ورق كرنب محشي على الطريقة المصرية' },

  // الطواجن
  { id: 'tg_01', name: 'طاجن بطاطس بالدجاج', price: 45, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍲', description: 'طاجن بطاطس بالدجاج في الفرن' },
  { id: 'tg_02', name: 'طاجن بطاطس باللحمة', price: 45, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🍲', description: 'طاجن بطاطس باللحمة البقري' },
  { id: 'tg_03', name: 'طاجن بطاطس سادة', price: 30, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🥔', description: 'طاجن بطاطس سادة في الفرن' },
  { id: 'tg_04', name: 'ورقة لحمة', price: 49, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🍲', description: 'ورقة لحمة بالخضار في الفرن' },
  { id: 'tg_05', name: 'طاجن أرز معمر سادة', price: 30, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍚', description: 'أرز معمر في الفرن على الطريقة المصرية' },
  { id: 'tg_06', name: 'طاجن أرز معمر باللحمة', price: 49, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🍚', description: 'أرز معمر باللحمة في الفرن' },
  { id: 'tg_07', name: 'طاجن معمر بالحمام', price: 65, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 35, isAvailable: true, emoji: '🕊️', description: 'أرز معمر بالحمام البلدي' },
  { id: 'tg_08', name: 'طاجن ملوخية سادة مع أرز', price: 27, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🥬', description: 'ملوخية مصرية خضراء مع أرز أبيض' },
  { id: 'tg_09', name: 'طاجن ملوخية بالدجاج مع أرز', price: 49, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍗', description: 'ملوخية بالدجاج مع أرز أبيض' },
  { id: 'tg_10', name: 'ملوخية مع مكعبات لحم مقلي', price: 50, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🥩', description: 'ملوخية خضراء مع مكعبات لحم مقلية' },
  { id: 'tg_11', name: 'طاجن بامية باللحمة', price: 50, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🍲', description: 'بامية باللحمة البقري' },
  { id: 'tg_12', name: 'طاجن بامية سادة مع أرز', price: 35, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍲', description: 'بامية سادة مع أرز أبيض' },
  { id: 'tg_13', name: 'طاجن ورق عنب بالكوارع', price: 50, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 35, isAvailable: true, emoji: '🍃', description: 'ورق عنب مع كوارع بقري' },
  { id: 'tg_14', name: 'طاجن عكاوي بالبصل', price: 49, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🧅', description: 'عكاوي بقري بالبصل في الفرن' },
  { id: 'tg_15', name: 'طاجن لحم بالبصل', price: 49, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🧅', description: 'لحم بقري بالبصل في الفرن' },
  { id: 'tg_16', name: 'طاجن مسقعة باللحم المفروم', price: 45, category: 'الطواجن', categoryId: 'tawagen', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🍆', description: 'مسقعة مصرية باللحم المفروم والباذنجان' },

  // الفتة
  { id: 'ft_01', name: 'فتة بمكعبات لحمة بقري', price: 55, category: 'الفتة', categoryId: 'fatta', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍚', description: 'فتة مصرية بمكعبات اللحم البقري' },
  { id: 'ft_02', name: 'فتة موزة ضاني', price: 60, category: 'الفتة', categoryId: 'fatta', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍖', description: 'فتة موزة ضاني فاخرة' },
  { id: 'ft_03', name: 'فتة كوارع', price: 55, category: 'الفتة', categoryId: 'fatta', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🦴', description: 'فتة كوارع بقري تقليدية' },

  // دواجن وطيور
  { id: 'ck_01', name: 'دجاج إسكالوب', price: 35, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍗', description: 'إسكالوب دجاج مقرمش' },
  { id: 'ck_02', name: 'دجاجة كاملة محشية بالأرز', price: 49, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 40, isAvailable: true, emoji: '🍗', description: 'دجاجة كاملة محشية أرز ومشوية بالفرن' },
  { id: 'dk_01', name: 'نصف بطة بلدي مع محاشي', price: 110, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 45, isAvailable: true, emoji: '🦆', description: 'نصف بطة بلدي مع تشكيلة محاشي' },
  { id: 'dk_02', name: 'نصف بطة مشوية بالفرن', price: 100, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 40, isAvailable: true, emoji: '🦆', description: 'نصف بطة مشوية في الفرن' },
  { id: 'pg_01', name: 'حمام محشي أرز (1 حبة)', price: 55, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🕊️', description: 'حمام بلدي محشي أرز' },
  { id: 'pg_02', name: 'حمام محشي أرز (2 حبة)', price: 105, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 35, isAvailable: true, emoji: '🕊️', description: 'جوز حمام بلدي محشي أرز' },
  { id: 'pg_03', name: 'حمام محشي فريك (1 حبة)', price: 55, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🕊️', description: 'حمام بلدي محشي فريك' },
  { id: 'pg_04', name: 'حمام محشي فريك (2 حبة)', price: 110, category: 'دواجن وطيور', categoryId: 'poultry_food', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 35, isAvailable: true, emoji: '🕊️', description: 'جوز حمام بلدي محشي فريك' },

  // أطباق خاصة
  { id: 'sd_01', name: 'كتف ضاني بالفرن', price: 195, category: 'أطباق خاصة', categoryId: 'special', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 60, isAvailable: true, emoji: '⭐', description: 'كتف ضاني كامل مشوي بالفرن' },
  { id: 'sd_02', name: 'رقاق باللحمة المفرومة', price: 30, category: 'أطباق خاصة', categoryId: 'special', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🫓', description: 'رقاق مصري باللحمة المفرومة' },
  { id: 'sd_03', name: 'طاجن مكرونة بشاميل', price: 35, category: 'أطباق خاصة', categoryId: 'special', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍝', description: 'مكرونة بشاميل مصرية بالفرن' },
  { id: 'sd_04', name: 'مكرونة بالسجق الشرقي', price: 35, category: 'أطباق خاصة', categoryId: 'special', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍝', description: 'مكرونة بالسجق الشرقي الحار' },

  // المشاوي
  { id: 'gr_01', name: 'مشاوي مشكلة النيل جورميه', price: 59, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🔥', description: 'تشكيلة مشاوي النيل جورميه الخاصة' },
  { id: 'gr_02', name: 'مكس جريل لحوم', price: 59, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🥩', description: 'تشكيلة لحوم مشوية على الفحم' },
  { id: 'gr_03', name: 'كباب', price: 59, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍢', description: 'كباب مشوي على الفحم' },
  { id: 'gr_04', name: 'كفتة', price: 52, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍢', description: 'كفتة مشوية على الفحم' },
  { id: 'gr_05', name: 'ريش ضاني', price: 62, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 30, isAvailable: true, emoji: '🍖', description: 'ريش ضاني مشوية على الفحم' },
  { id: 'gr_06', name: 'طرب', price: 54, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍖', description: 'طرب مشوي على الفحم' },
  { id: 'gr_07', name: 'شيش طاووق', price: 42, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍗', description: 'شيش طاووق مشوي على الفحم' },
  { id: 'gr_08', name: 'نيفا', price: 79, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🥩', description: 'نيفا لحم مشوية فاخرة' },
  { id: 'gr_09', name: 'موزة مشوية', price: 60, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍖', description: 'موزة ضاني مشوية' },
  { id: 'gr_10', name: 'نصف دجاج مسحب', price: 39, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🍗', description: 'نصف دجاج مسحب ومشوي' },
  { id: 'gr_11', name: 'كبدة مشوية', price: 40, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🥩', description: 'كبدة مشوية على الفحم' },
  { id: 'gr_12', name: 'سجق مشوي', price: 45, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🌭', description: 'سجق شرقي مشوي على الفحم' },
  { id: 'gr_13', name: 'صدور دجاج مشوية', price: 40, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍗', description: 'صدور دجاج مشوية على الفحم' },
  { id: 'gr_14', name: 'رغيف حواوشي', price: 30, category: 'المشاوي', categoryId: 'grills', type: 'ready_food', unit: 'رغيف', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🫓', description: 'حواوشي بلدي مشوي' },

  // ساندوتشات
  { id: 'sw_01', name: 'ساندوتش كباب', price: 22, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥪', description: 'ساندوتش كباب مشوي على الفحم' },
  { id: 'sw_02', name: 'ساندوتش كبدة مشوية', price: 18, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥪', description: 'ساندوتش كبدة مشوية على الفحم' },
  { id: 'sw_03', name: 'ساندوتش كفتة', price: 20, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥪', description: 'ساندوتش كفتة مشوية' },
  { id: 'sw_04', name: 'ساندوتش سجق مشوي', price: 18, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥪', description: 'ساندوتش سجق مشوي' },
  { id: 'sw_05', name: 'ساندوتش طرب', price: 21, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥪', description: 'ساندوتش طرب مشوي' },
  { id: 'sw_06', name: 'ساندوتش شيش طاووق', price: 18, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥪', description: 'ساندوتش شيش طاووق مشوي' },
  { id: 'sw_07', name: 'ساندوتش بطاطس مقلية', price: 12, category: 'ساندوتشات', categoryId: 'sandwiches', type: 'ready_food', unit: 'ساندوتش', minWeight: 1, weightStep: 1, prepTime: 5, isAvailable: true, emoji: '🍟', description: 'ساندوتش بطاطس مقلية' },

  // فطير حادق
  { id: 'py_01', name: 'فطيرة مشكل لحوم', price: 50, category: 'فطير حادق', categoryId: 'savory_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🥧', description: 'فطيرة محشية مشكل لحوم' },
  { id: 'py_02', name: 'فطيرة مشكل جبن', price: 49, category: 'فطير حادق', categoryId: 'savory_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🧀', description: 'فطيرة محشية مشكل أجبان' },
  { id: 'py_03', name: 'فطيرة مشكل خضار', price: 42, category: 'فطير حادق', categoryId: 'savory_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🥬', description: 'فطيرة محشية خضار طازجة' },
  { id: 'py_04', name: 'فطيرة جمبري', price: 55, category: 'فطير حادق', categoryId: 'savory_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🦐', description: 'فطيرة محشية جمبري' },
  { id: 'py_05', name: 'فطيرة النيل جورميه حادق', price: 65, category: 'فطير حادق', categoryId: 'savory_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '⭐', description: 'فطيرة النيل جورميه الخاصة' },
  { id: 'py_06', name: 'مشلتت النيل', price: 69, category: 'فطير حادق', categoryId: 'savory_pastry', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '🫓', description: 'مشلتت النيل جورميه الخاص' },

  // فطير حلو
  { id: 'py_07', name: 'بغاشة حليب وسكر', price: 39, category: 'فطير حلو', categoryId: 'sweet_pastry', type: 'ready_food', unit: 'طبق', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🥛', description: 'بغاشة بالحليب والسكر' },
  { id: 'py_08', name: 'فطيرة كاسترد', price: 35, category: 'فطير حلو', categoryId: 'sweet_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍮', description: 'فطيرة محشية كاسترد' },
  { id: 'py_09', name: 'فطيرة قشطة وعسل', price: 40, category: 'فطير حلو', categoryId: 'sweet_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍯', description: 'فطيرة بالقشطة والعسل' },
  { id: 'py_10', name: 'نوتيلا بالمكسرات', price: 40, category: 'فطير حلو', categoryId: 'sweet_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍫', description: 'فطيرة نوتيلا بالمكسرات' },
  { id: 'py_11', name: 'فطيرة النيل جورميه حلو', price: 49, category: 'فطير حلو', categoryId: 'sweet_pastry', type: 'ready_food', unit: 'فطيرة', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '⭐', description: 'فطيرة النيل جورميه الحلوة الخاصة' },

  // كريب حادق
  { id: 'cr_01', name: 'كريب النيل', price: 49, category: 'كريب حادق', categoryId: 'savory_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '⭐', description: 'كريب النيل جورميه الخاص' },
  { id: 'cr_02', name: 'كريب شيش طاووق', price: 35, category: 'كريب حادق', categoryId: 'savory_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🫓', description: 'كريب محشي شيش طاووق' },
  { id: 'cr_03', name: 'كريب برجر لحم', price: 35, category: 'كريب حادق', categoryId: 'savory_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍔', description: 'كريب محشي برجر لحم' },
  { id: 'cr_04', name: 'كريب بانيه دجاج', price: 35, category: 'كريب حادق', categoryId: 'savory_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🍗', description: 'كريب محشي بانيه دجاج' },
  { id: 'cr_05', name: 'كريب مشكل لحوم', price: 45, category: 'كريب حادق', categoryId: 'savory_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 15, isAvailable: true, emoji: '🥩', description: 'كريب محشي مشكل لحوم' },
  { id: 'cr_06', name: 'كريب بطاطس', price: 30, category: 'كريب حادق', categoryId: 'savory_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🍟', description: 'كريب محشي بطاطس مقلية' },

  // كريب حلو
  { id: 'cr_07', name: 'كريب نوتيلا لوتس', price: 37, category: 'كريب حلو', categoryId: 'sweet_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🍫', description: 'كريب نوتيلا مع بسكويت لوتس' },
  { id: 'cr_08', name: 'كريب نوتيلا مكسرات', price: 37, category: 'كريب حلو', categoryId: 'sweet_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🥜', description: 'كريب نوتيلا بالمكسرات المشكلة' },
  { id: 'cr_09', name: 'كريب نوتيلا فواكه', price: 42, category: 'كريب حلو', categoryId: 'sweet_crepe', type: 'ready_food', unit: 'حبة', minWeight: 1, weightStep: 1, prepTime: 10, isAvailable: true, emoji: '🍓', description: 'كريب نوتيلا بالفواكه الطازجة' },

  // بيتزا
  { id: 'pz_01', name: 'بيتزا مارغريتا', price: 45, category: 'بيتزا', categoryId: 'pizza', type: 'ready_food', unit: 'بيتزا', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍕', description: 'بيتزا مارغريتا كلاسيكية' },
  { id: 'pz_02', name: 'بيتزا دجاج', price: 45, category: 'بيتزا', categoryId: 'pizza', type: 'ready_food', unit: 'بيتزا', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍕', description: 'بيتزا بالدجاج المشوي' },
  { id: 'pz_03', name: 'بيتزا مكس لحوم', price: 52, category: 'بيتزا', categoryId: 'pizza', type: 'ready_food', unit: 'بيتزا', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🍕', description: 'بيتزا مشكل لحوم' },
  { id: 'pz_04', name: 'بيتزا النيل حشو الأطراف', price: 69, category: 'بيتزا', categoryId: 'pizza', type: 'ready_food', unit: 'بيتزا', minWeight: 1, weightStep: 1, prepTime: 25, isAvailable: true, emoji: '⭐', description: 'بيتزا النيل جورميه بحشو الأطراف' },
  { id: 'pz_05', name: 'بيتزا جمبري', price: 60, category: 'بيتزا', categoryId: 'pizza', type: 'ready_food', unit: 'بيتزا', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🦐', description: 'بيتزا بالجمبري' },
  { id: 'pz_06', name: 'بيتزا مكس جبن', price: 49, category: 'بيتزا', categoryId: 'pizza', type: 'ready_food', unit: 'بيتزا', minWeight: 1, weightStep: 1, prepTime: 20, isAvailable: true, emoji: '🧀', description: 'بيتزا أربع أجبان' },
];

export const allProducts = [...meatProducts, ...readyFoodProducts];
