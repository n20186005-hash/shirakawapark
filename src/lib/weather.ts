export const forecastUrl = "https://www.jma.go.jp/bosai/forecast/#area_type=offices&area_code=230000";
export const officialForecast: Record<string,{title:string;lead:string;note:string}> = {
  "ja": {
    "title": "気象庁の愛知県の天気予報",
    "lead": "名古屋市は「西部」の予報を確認してください。",
    "note": "当サイトは気象データを自動取得しません。リンク先は気象庁のサイトです。"
  },
  "en": {
    "title": "Japan Meteorological Agency forecast for Aichi",
    "lead": "Select Western Aichi for Nagoya.",
    "note": "This site does not retrieve weather data automatically. The link opens the Japan Meteorological Agency website."
  },
  "zh": {
    "title": "日本气象厅爱知县天气预报",
    "lead": "名古屋市请看爱知县西部预报。",
    "note": "本站不会自动获取天气数据。该链接会打开日本气象厅网站。"
  },
  "ko": {
    "title": "일본 기상청 아이치현 예보",
    "lead": "나고야시는 아이치현 서부 예보를 확인하세요.",
    "note": "이 사이트는 기상 데이터를 자동으로 불러오지 않습니다. 링크는 일본 기상청 웹사이트로 연결됩니다."
  }
};
