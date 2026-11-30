/**
 * Promo Configuration
 * Toggle these to enable/disable promotional components
 */

export const promoConfig = {
    // Floating Side Banner (appears on scroll), global
    floatingBanner: {
        enabled: true,
        badge: "NEW MODULE",
        title: "Module 4: Growth Foundations",
        subtitle: "Find your best clients in your own data, plan the month, and fix the page they land on",
        linkText: "Start Module 4",
        linkUrl: "https://cc4.marketing/modules/4/icp-from-client-data/",
        triggerPercent: 70
    },

    // Lesson Promo Banner (floating inside course lessons)
    lessonBanner: {
        enabled: true,
        storageKey: "lesson-promo-m4-growth-foundations",
        cooldownDays: 3,
        linkUrl: "https://cc4.marketing/modules/4/icp-from-client-data/"
    }
};
