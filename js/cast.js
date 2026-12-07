/* cast.js — جدول الأدوار: شكل + صوت افتراضي + أسلوب TTS */
(function (g) {
  'use strict';
  const ROLES = {
    sheikh: {
      label: 'الشيخ (الحاكي)', defaultName: 'الحاج السعيد', voice: 'Algenib',
      style: "Say in an elderly Algerian man's warm, slow, wise storytelling voice with a Algerian Arabic accent, relaxed, with gentle humor",
    },
    ajouz: {
      label: 'العجوز (المتفاعلة)', defaultName: 'خالتي فاطمة', voice: 'Gacrux',
      style: "Say in an elderly Algerian woman's curious, playful, slightly teasing voice with an Algerian Arabic accent, expressive and lively",
    },
  };
  const VOICES = ['Algenib', 'Charon', 'Orus', 'Alnilam', 'Fenrir', 'Enceladus', 'Iapetus', 'Gacrux', 'Vindemiatrix', 'Sulafat', 'Achernar', 'Despina', 'Callirrhoe', 'Zephyr'];
  g.Cast = { ROLES, VOICES };
})(window);
