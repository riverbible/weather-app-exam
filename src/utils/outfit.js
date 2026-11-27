export const getOutfit = (temp) => {
  if (temp >= 28) return '민소매, 반팔, 반바지, 린넨 소재';
  if (temp >= 22) return '반팔, 얇은 셔츠, 반바지, 면바지';
  if (temp >= 16) return '얇은 가디건, 긴팔티, 맨투맨, 청바지';
  if (temp >= 10) return '자켓, 야상, 셔츠, 니트, 청바지';
  if (temp >= 4) return '코트, 가죽자켓, 니트, 히트텍, 기모바지';
  return '패딩, 두꺼운 코트, 목도리, 기모 제품';
};