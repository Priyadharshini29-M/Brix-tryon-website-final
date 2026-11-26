<?php
declare(strict_types=1);

/** Building blocks for the legal pages (port of LegalLayout.jsx). Text arguments are trusted HTML. */

if (!function_exists('lg_svg')) {
    function lg_svg(string $inner, int $size = 16, float $stroke = 2.4): string
    {
        return '<svg width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' . $stroke . '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $inner . '</svg>';
    }

    function lg_icon(string $name): string
    {
        if ($name === 'dot') {
            return '<span class="lg-ic ic-dot" aria-hidden="true"></span>';
        }
        $paths = [
            'check' => '<path d="M20 6 9 17l-5-5"/>',
            'info' => '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
            'warn' => '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
            'clock' => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
            'minus' => '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
        ];
        return '<span class="lg-ic ic-' . e($name) . '">' . lg_svg($paths[$name] ?? $paths['check']) . '</span>';
    }

    function lg_section_open(int $n, string $title): void
    {
        echo '<section id="s' . $n . '" class="lg-sec"><span class="lg-num" aria-hidden="true">' . str_pad((string) $n, 2, '0', STR_PAD_LEFT) . '</span><h2>' . $title . '</h2>';
    }
    function lg_section_close(): void
    {
        echo '</section>';
    }
    function lg_p(string $html): void
    {
        echo '<p class="lg-p">' . $html . '</p>';
    }
    function lg_sub(string $html): void
    {
        echo '<h3 class="lg-h3">' . $html . '</h3>';
    }
    function lg_list(array $items, string $icon = 'check'): void
    {
        echo '<ul class="lg-list">';
        foreach ($items as $item) {
            echo '<li>' . lg_icon($icon) . '<span>' . $item . '</span></li>';
        }
        echo '</ul>';
    }
    function lg_callout(string $label, string $html): void
    {
        echo '<div class="lg-callout"><b>' . $label . '</b>' . $html . '</div>';
    }
    function lg_table(array $head, array $rows): void
    {
        echo '<div class="lg-table-wrap"><table class="lg-table"><thead><tr>';
        foreach ($head as $h) {
            echo '<th>' . $h . '</th>';
        }
        echo '</tr></thead><tbody>';
        foreach ($rows as [$a, $b]) {
            echo '<tr><td>' . $a . '</td><td>' . $b . '</td></tr>';
        }
        echo '</tbody></table></div>';
    }
    function lg_contact(string $extra = '', string $title = 'Brix-Tryon Support'): void
    {
        echo '<div class="lg-contact"><h3>' . $title . '</h3><p>Email: <a href="mailto:' . e(SUPPORT_EMAIL) . '">' . e(SUPPORT_EMAIL) . '</a></p>' . $extra . '</div>';
    }

    /**
     * Opens the legal shell: progress bar, hero, ToC, and the opening of .lg-main.
     * $o: title, updated, intro, sections [[id,title],...]. Call legal_close($cta) afterwards.
     */
    function legal_open(array $o): void
    {
        $words = '';
        foreach (explode(' ', $o['title']) as $i => $w) {
            $words .= '<span class="lg-w" aria-hidden="true"><span style="--i:' . $i . '">' . e($w) . '</span></span>';
        }
        echo '<div class="lg-root" data-legal><div class="lg-progress" data-legal-bar aria-hidden="true"></div>';
        echo '<header class="lg-hero"><span class="lg-blob a" aria-hidden="true"></span><span class="lg-blob b" aria-hidden="true"></span><div class="lg-hero-in">';
        echo '<h1 class="lg-title" aria-label="' . e($o['title']) . '">' . $words . '</h1>';
        echo '<svg class="lg-swoosh" viewBox="0 0 240 18" aria-hidden="true"><path pathLength="1" d="M3 12 C 50 2, 110 2, 237 9"/></svg>';
        echo '<div class="lg-hero-meta"><span class="lg-date">' . lg_svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 16, 2.2) . ' Last updated ' . e($o['updated']) . '</span></div>';
        echo '<p class="lg-intro">' . e($o['intro']) . '</p></div></header>';
        echo '<div class="lg-grid"><aside class="lg-toc" aria-label="Contents"><p class="lg-toc-title">Contents</p><ol>';
        foreach ($o['sections'] as $i => [$id, $t]) {
            echo '<li><a href="#' . e($id) . '" data-legal-link class="' . ($i === 0 ? 'on' : '') . '"><span>' . ($i + 1) . '</span>' . e($t) . '</a></li>';
        }
        echo '</ol></aside><div class="lg-main" data-legal-main>';
    }

    /** $cta: [[href,label,primary?],...] */
    function legal_close(array $cta): void
    {
        echo '<div class="lg-cta">';
        foreach ($cta as $c) {
            $primary = !empty($c[2]);
            echo '<a href="' . e($c[0]) . '" class="lg-btn ' . ($primary ? 'primary' : 'ghost') . '">' . e($c[1])
                . ($primary ? lg_svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 18, 2.2) : '') . '</a>';
        }
        echo '</div></div></div>';
        echo '<button type="button" data-legal-top class="lg-top" aria-label="Back to top">' . lg_svg('<path d="M12 19V5M6 11l6-6 6 6"/>', 20, 2.4) . '</button></div>';
    }
}
