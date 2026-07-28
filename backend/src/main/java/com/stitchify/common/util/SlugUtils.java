package com.stitchify.common.util;

import java.text.Normalizer;
import java.util.regex.Pattern;

/**
 * Utility for generating URL-safe slugs from product names.
 */
public final class SlugUtils {

    private static final Pattern NON_ALPHANUMERIC = Pattern.compile("[^a-z0-9]+");
    private static final Pattern LEADING_TRAILING = Pattern.compile("^-|-$");

    private SlugUtils() {}

    public static String toSlug(String input) {
        if (input == null || input.isBlank()) return "";
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "");
        String lower = normalized.toLowerCase();
        String slugged = NON_ALPHANUMERIC.matcher(lower).replaceAll("-");
        return LEADING_TRAILING.matcher(slugged).replaceAll("");
    }

    /** Append a numeric suffix to make a slug unique. */
    public static String toUniqueSlug(String base, int suffix) {
        return toSlug(base) + "-" + suffix;
    }
}
