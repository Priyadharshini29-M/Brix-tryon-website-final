<?php
$EX = '/assets/img/examples';
$g = fn($id, $name, $garment, $tryon) => ['id' => $id, 'name' => $name, 'garment' => "$EX/$garment", 'tryon' => "$EX/$tryon"];

return [
    'shopperPhoto' => "$EX/women-shopper.png",
    'shopperPhotoHis' => "$EX/mens-shopper.png",
    'garmentsHis' => [
        $g('suit', 'Suit', 'suit.png', 'brix-tryon-suit.png'),
        $g('sherwani', 'Sherwani', 'sherwani.png', 'brix-tryon-sherwani.png'),
        $g('veshti', 'Veshti', 'veshti.png', 'brix-tryon-veshti.png'),
        $g('casual-his', 'Casual wear', 'casualwear.png', 'brix-tryon-casualwear.png'),
        $g('sports-his', 'Sports wear', 'sportswear.png', 'brix-tryon-sportswear.png'),
    ],
    'garments' => [
        $g('bridal', 'Bridal gown', 'bridal-gown.png', 'brix-try-on-bridal-gown.png'),
        $g('kurta', 'Kurta set', 'kurta-set.png', 'brix-tryon-kurta-set.png'),
        $g('sharara', 'Sharara set', 'sharara.png', 'brix-try-on-sharara.png'),
        $g('casual', 'Casual wear', 'casual-wear.png', 'brix-try-on-casual-wear.png'),
        $g('sports', 'Sports wear', 'sports-wear.png', 'brix-try-on-sports-wear.png'),
    ],
    'media' => [
        'videoLook' => '/assets/img/motion/v1.gif?v=20261128',
        'videoSize' => '/assets/img/motion/v2.gif?v=20261128',
        'storeTryon' => "$EX/brix-tryon-kurta-set.png",
        'experienceCenter' => '/assets/img/uploads/try-on%20pic.png',
        'dashboard' => '/assets/img/product/brix-tryon-dashboard.png',
    ],
];
