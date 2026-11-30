<?php
if (!defined('ABSPATH')) exit;
function tablomon_orbit_setup(){
  load_theme_textdomain('tablomon-orbit',get_template_directory().'/languages');
  add_theme_support('title-tag'); add_theme_support('post-thumbnails'); add_theme_support('custom-logo',array('height'=>64,'width'=>210,'flex-height'=>true,'flex-width'=>true));
  add_theme_support('woocommerce'); add_theme_support('wc-product-gallery-zoom'); add_theme_support('wc-product-gallery-lightbox'); add_theme_support('wc-product-gallery-slider');
  add_theme_support('editor-styles'); add_theme_support('responsive-embeds'); add_theme_support('custom-background');
  register_nav_menus(array('primary'=>__('ناوبری اصلی','tablomon-orbit'),'footer'=>__('پیوندهای فوتر','tablomon-orbit')));
}
add_action('after_setup_theme','tablomon_orbit_setup');
function tablomon_orbit_assets(){
  wp_enqueue_style('tablomon-orbit-font','https://fonts.googleapis.com/css2?family=Estedad:wght@400;500;600;700;800&display=swap',array(),null);
  wp_enqueue_style('tablomon-orbit-style',get_stylesheet_uri(),array(),wp_get_theme()->get('Version'));
  wp_enqueue_style('tablomon-orbit-components',get_template_directory_uri().'/assets/theme.css',array('tablomon-orbit-style'),wp_get_theme()->get('Version'));
  wp_enqueue_script('tablomon-orbit-js',get_template_directory_uri().'/assets/theme.js',array(),wp_get_theme()->get('Version'),true);
  wp_localize_script('tablomon-orbit-js','tablomonOrbit',array('ajaxUrl'=>admin_url('admin-ajax.php'),'nonce'=>wp_create_nonce('tablomon-orbit')));
}
add_action('wp_enqueue_scripts','tablomon_orbit_assets');
function tablomon_orbit_sanitize_trust_html($value){$allowed=array('a'=>array('href'=>array(),'target'=>array(),'rel'=>array(),'referrerpolicy'=>array(),'aria-label'=>array()),'img'=>array('src'=>array(),'alt'=>array(),'width'=>array(),'height'=>array(),'loading'=>array(),'referrerpolicy'=>array(),'style'=>array()),'div'=>array('class'=>array()),'span'=>array('class'=>array()),'p'=>array('class'=>array()),'br'=>array());return wp_kses($value,$allowed);}
function tablomon_orbit_customize($wp_customize){
  $wp_customize->add_section('tablomon_home',array('title'=>'تابلومون | صفحه‌ی نخست','priority'=>30));
  $fields=array(
    'hero_title'=>array('عنوان اصلی','یک خاطره، یک تابلو ماندگار','text'),
    'hero_text'=>array('توضیح کوتاه صفحه‌ی نخست','ماه، ستاره، مکان و صدای لحظه‌های خاصت را به یک اثر ماندگار تبدیل کن.','textarea'),
    'categories_title'=>array('عنوان دسته‌بندی‌ها','از کجا شروع کنیم؟','text'),
    'categories_text'=>array('توضیح دسته‌بندی‌ها','یک دسته را انتخاب کن و نمونه‌ها را ببین.','textarea'),
    'builder_title'=>array('عنوان معرفی ساخت تابلو','پیش از سفارش، طرحت را روی دیوار ببین','text'),
    'builder_text'=>array('توضیح معرفی ساخت تابلو','نوع چاپ، اندازه و قاب را انتخاب کن و نمای تقریبی را بررسی کن.','textarea'),
    'moon_text'=>array('توضیح دانلود ماه شب تولد','تاریخ را انتخاب کن و تصویر ماه شب تولدت را بساز.','textarea'),
    'flowers_text'=>array('توضیح بخش گل‌ها','باکس گل و دسته‌گل برای کامل‌کردن هدیه‌ی تو.','textarea'),
    'moon_title'=>array('عنوان بخش ماه شب تولد','ماه شب تولدت را همیشه کنار خودت داشته باش','text'),
    'flowers_title'=>array('عنوان بخش گل‌ها','یک دسته گل، کنار یک خاطره','text'),
    'footer_text'=>array('متن کوتاه فوتر','خاطره‌هایت را در قابی ماندگار نگه دار.','textarea'),
    'footer_enamad_img'=>array('نشانی تصویر اینماد','https://','url'),
    'footer_enamad_link'=>array('پیوند اینماد','https://','url'),
    
    'footer_gateway_img'=>array('نشانی تصویر نشان درگاه پرداخت','https://','url'),
    'footer_gateway_link'=>array('پیوند درگاه پرداخت','https://','url'),
    
        'accent_color'=>array('رنگ تأکیدی','748fcb','color'),
    'board_product_id'=>array('شناسه محصول پایه‌ی تابلو در ووکامرس','0','number'),
    'moon_product_id'=>array('شناسه محصول ماه خام در ووکامرس','0','number'),
    'wallpaper_product_id'=>array('شناسه محصول تصویر زمینه در ووکامرس','0','number'),
  );
  foreach($fields as $key=>$f){$setting='tablomon_'.$key;$wp_customize->add_setting($setting,array('default'=>$f[1],'sanitize_callback'=>$f[2]==='color'?'sanitize_hex_color':($f[2]==='url'?'esc_url_raw':($f[2]==='number'?'absint':($f[2]==='textarea'?'sanitize_textarea_field':'sanitize_text_field')))));$wp_customize->add_control($setting,array('label'=>$f[0],'section'=>'tablomon_home','type'=>$f[2]));}
  foreach(array('footer_enamad_html'=>'کد HTML امن اینماد','footer_gateway_html'=>'کد HTML امن درگاه') as $key=>$label){$wp_customize->add_setting('tablomon_'.$key,array('default'=>'','sanitize_callback'=>'tablomon_orbit_sanitize_trust_html'));$wp_customize->add_control('tablomon_'.$key,array('label'=>$label,'section'=>'tablomon_home','type'=>'textarea','description'=>'فقط تگ‌های امن تصویر و پیوند ذخیره می‌شوند.'));}
}
add_action('customize_register','tablomon_orbit_customize');
function tablomon_orbit_categories(){
  if(function_exists('get_terms')){$terms=get_terms(array('taxonomy'=>'product_cat','hide_empty'=>false,'number'=>50));if(!is_wp_error($terms)&&$terms)return $terms;}
  return array();
}
function tablomon_orbit_cat_link($slug){$term=get_term_by('slug',$slug,'product_cat');if($term&&!is_wp_error($term))return get_term_link($term);return function_exists('wc_get_page_permalink')?wc_get_page_permalink('shop'):home_url('/shop/');}
function tablomon_orbit_add_cart_meta($cart_item_data,$product_id){
  if(empty($_POST['tablomon_design_nonce'])||!wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['tablomon_design_nonce'])),'tablomon_design'))return $cart_item_data;
  foreach(array('طرح'=>'design_type','تاریخ'=>'design_date','شهر'=>'design_city','اندازه'=>'design_size','نحوه نصب'=>'design_mount','متن سفارشی'=>'design_caption') as $label=>$key){if(isset($_POST[$key]))$cart_item_data['tablomon_'.$key]=sanitize_text_field(wp_unslash($_POST[$key]));}
  $cart_item_data['tablomon_unique']=wp_generate_uuid4();return $cart_item_data;
}
add_filter('woocommerce_add_cart_item_data','tablomon_orbit_add_cart_meta',10,2);
function tablomon_orbit_cart_meta_display($item_data,$cart_item){foreach(array('design_type'=>'طرح','design_date'=>'تاریخ','design_city'=>'شهر','design_size'=>'اندازه','design_mount'=>'نحوه نصب','design_format'=>'نوع خروجی','design_caption'=>'متن') as $key=>$label){if(!empty($cart_item['tablomon_'.$key]))$item_data[]=array('key'=>$label,'value'=>wc_clean($cart_item['tablomon_'.$key]));}return $item_data;}
add_filter('woocommerce_get_item_data','tablomon_orbit_cart_meta_display',10,2);
function tablomon_orbit_order_meta($item,$cart_item_key,$values,$order){foreach(array('design_type'=>'طرح','design_date'=>'تاریخ','design_city'=>'شهر','design_size'=>'اندازه','design_mount'=>'نحوه نصب','design_format'=>'نوع خروجی','design_caption'=>'متن') as $key=>$label){if(!empty($values['tablomon_'.$key]))$item->add_meta_data($label,$values['tablomon_'.$key],true);}}
add_action('woocommerce_checkout_create_order_line_item','tablomon_orbit_order_meta',10,4);
