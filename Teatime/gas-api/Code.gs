var SHEET_NAME = 'Orders';
var SCRIPT_PROP_SPREADSHEET_ID = '1WeLLgdk82xK8z45R2ei0VNP9nr_ZwyKONDfSHJEwpM8';
var SPREADSHEET_ID = '1WeLLgdk82xK8z45R2ei0VNP9nr_ZwyKONDfSHJEwpM8';
var ACTIVE_BRANDS_PROP = 'ACTIVE_BRAND_IDS';
var ORDER_GROUP_NAME_PROP = 'ORDER_GROUP_NAME';

var BRAND_DATA = [
  {
    "id": "chahi",
    "name": "茶海 CHAHI",
    "categories": [
      {
        "name": "茶海經典",
        "items": [
          {
            "name": "茶海仙草饌拿鐵",
            "price": 70,
            "only": "cold"
          },
          {
            "name": "經典仙草饌",
            "price": 55,
            "only": "cold"
          },
          {
            "name": "番茄梅梅",
            "price": 70,
            "only": "cold"
          },
          {
            "name": "芭樂梅梅",
            "price": 70,
            "only": "cold"
          },
          {
            "name": "紅豆紫米拿鐵",
            "price": 70,
            "note": "去冰 +10",
            "noIceExtra": 10
          },
          {
            "name": "鮮果柚柚",
            "price": 65,
            "only": "cold"
          },
          {
            "name": "水蜜桃輕烏",
            "price": 70,
            "only": "cold"
          }
        ]
      },
      {
        "name": "茶韻回甘",
        "items": [
          {
            "name": "茶海・青",
            "price": 40
          },
          {
            "name": "錫蘭・紅",
            "price": 35
          },
          {
            "name": "三薰・綠",
            "price": 35
          },
          {
            "name": "輕焙・烏",
            "price": 40
          },
          {
            "name": "甘焙・大麥",
            "price": 35
          },
          {
            "name": "仙草・甘茶",
            "price": 40
          },
          {
            "name": "養樂多多綠",
            "price": 55,
            "only": "cold"
          }
        ]
      },
      {
        "name": "厚奶時光",
        "items": [
          {
            "name": "錫蘭奶茶",
            "price": 55
          },
          {
            "name": "三薰奶茶",
            "price": 55
          },
          {
            "name": "輕烏奶茶",
            "price": 55
          },
          {
            "name": "珍珠奶茶",
            "price": 55
          },
          {
            "name": "椰果奶茶",
            "price": 55
          },
          {
            "name": "茉綠凍奶茶",
            "price": 55,
            "only": "cold"
          },
          {
            "name": "仙草饌奶茶",
            "price": 65,
            "only": "cold"
          },
          {
            "name": "布丁奶茶",
            "price": 65
          }
        ]
      },
      {
        "name": "濃醇極鮮",
        "items": [
          {
            "name": "錫蘭鮮奶茶",
            "price": 65
          },
          {
            "name": "三薰鮮奶茶",
            "price": 65
          },
          {
            "name": "輕烏鮮奶茶",
            "price": 65
          },
          {
            "name": "珍珠拿鐵",
            "price": 65
          },
          {
            "name": "茉綠凍拿鐵",
            "price": 65,
            "only": "cold"
          },
          {
            "name": "布丁拿鐵",
            "price": 75
          },
          {
            "name": "薑汁拿鐵",
            "price": 60,
            "only": "hot"
          }
        ]
      },
      {
        "name": "鮮果茶語",
        "items": [
          {
            "name": "甘梅青",
            "price": 50
          },
          {
            "name": "檸檬冰茶",
            "price": 55
          },
          {
            "name": "百香綠綠",
            "price": 60
          },
          {
            "name": "茉綠凍檸青",
            "price": 60,
            "only": "cold"
          },
          {
            "name": "芭樂檸檬綠",
            "price": 65,
            "only": "cold"
          },
          {
            "name": "百香綠",
            "price": 65,
            "only": "cold"
          },
          {
            "name": "黑糖薑母茶",
            "price": 55,
            "only": "hot"
          },
          {
            "name": "桂圓紅棗茶",
            "price": 60
          }
        ]
      }
    ]
  },
  {
    "id": "coco",
    "name": "CoCo 都可",
    "categories": [
      {
        "name": "熱門新品",
        "items": [
          {
            "name": "蜜桃映烏龍",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "only": "cold"
          },
          {
            "name": "茉香凍奶綠",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "only": "cold"
          },
          {
            "name": "紅柚雙響炮",
            "price": 75,
            "sizes": [
              {
                "name": "L",
                "price": 75
              }
            ],
            "only": "cold"
          },
          {
            "name": "擂擂穀麥奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "手作仙草凍乳",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "only": "cold"
          }
        ]
      },
      {
        "name": "激推水果茶",
        "items": [
          {
            "name": "粉角檸檬冬瓜",
            "price": 65,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 65
              }
            ]
          },
          {
            "name": "檸檬奇遇金桔",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "芒裡偷閒奇亞籽",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "21歲輕檸烏龍",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "百香雙響炮",
            "price": 75,
            "sizes": [
              {
                "name": "L",
                "price": 75
              }
            ],
            "only": "cold"
          },
          {
            "name": "葡萄柚果粒茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "百香綠茶",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "芒果綠茶",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "檸檬紅茶",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "檸檬綠茶",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "檸檬青茶",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "檸檬冬瓜露",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          },
          {
            "name": "蕎麥冬瓜露",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 55
              }
            ]
          },
          {
            "name": "冬瓜西谷米",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 50
              }
            ],
            "only": "cold"
          },
          {
            "name": "金桔檸檬",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "綠茶養樂多",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "only": "cold"
          }
        ]
      },
      {
        "name": "醇品咖啡香",
        "items": [
          {
            "name": "職人美式(14oz)",
            "price": 30,
            "sizes": [
              {
                "name": "14oz",
                "price": 30
              }
            ]
          },
          {
            "name": "職人拿鐵(14oz)",
            "price": 65,
            "sizes": [
              {
                "name": "14oz",
                "price": 65
              }
            ]
          },
          {
            "name": "紅柚香檸美式(L)",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "only": "cold"
          },
          {
            "name": "西西里手搗檸檬美式(L)",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "only": "cold"
          },
          {
            "name": "珍珠職人拿鐵 (14oz)",
            "price": 75,
            "sizes": [
              {
                "name": "14oz",
                "price": 75
              }
            ]
          },
          {
            "name": "粉角職人拿鐵 (14oz)",
            "price": 75,
            "sizes": [
              {
                "name": "14oz",
                "price": 75
              }
            ]
          },
          {
            "name": "粉角生椰拿鐵 (14oz)",
            "price": 70,
            "sizes": [
              {
                "name": "14oz",
                "price": 70
              }
            ],
            "only": "cold"
          },
          {
            "name": "生椰職人拿鐵(14oz)",
            "price": 60,
            "sizes": [
              {
                "name": "14oz",
                "price": 60
              }
            ],
            "only": "cold"
          },
          {
            "name": "珍珠黑糖拿鐵 (14oz)",
            "price": 80,
            "sizes": [
              {
                "name": "14oz",
                "price": 80
              }
            ]
          },
          {
            "name": "雪沙椰椰咖啡 (14oz)",
            "price": 75,
            "sizes": [
              {
                "name": "14oz",
                "price": 75
              }
            ],
            "only": "cold"
          }
        ]
      },
      {
        "name": "就愛喝奶茶",
        "items": [
          {
            "name": "茉香奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "阿薩姆奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "珍珠奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "奶茶三兄弟",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "布丁奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "西谷米奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "粉角奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          }
        ]
      },
      {
        "name": "經典純茶",
        "items": [
          {
            "name": "高山紅茶",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          },
          {
            "name": "茉莉綠茶",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          },
          {
            "name": "四季春青茶",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          },
          {
            "name": "21歲青烏龍",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          },
          {
            "name": "蕎麥四季春",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "仙草蜜",
            "price": 45,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 45
              }
            ],
            "only": "cold"
          },
          {
            "name": "四季珍椰青",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 55
              }
            ],
            "only": "cold"
          }
        ]
      },
      {
        "name": "濃純鮮奶",
        "items": [
          {
            "name": "英式鮮奶茶",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "珍珠鮮奶茶",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ]
          },
          {
            "name": "粉角鮮奶茶",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ]
          }
        ]
      },
      {
        "name": "獨門酷冰沙",
        "items": [
          {
            "name": "芒果冰沙",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 60
              }
            ],
            "only": "cold"
          },
          {
            "name": "芒果沙牛乳",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 60
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "only": "cold"
          }
        ]
      }
    ]
  },
  {
    "id": "peaktea",
    "name": "青山 Peak Tea",
    "categories": [
      {
        "name": "青",
        "items": [
          {
            "name": "春青",
            "price": 35,
            "sizes": [
              {
                "name": "M",
                "price": 30
              },
              {
                "name": "L",
                "price": 35
              }
            ]
          },
          {
            "name": "夏青",
            "price": 35,
            "sizes": [
              {
                "name": "M",
                "price": 30
              },
              {
                "name": "L",
                "price": 35
              }
            ]
          },
          {
            "name": "秋青",
            "price": 45,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 45
              }
            ]
          },
          {
            "name": "冬青",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          }
        ]
      },
      {
        "name": "無咖啡因",
        "items": [
          {
            "name": "東方菊花茶",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ]
          },
          {
            "name": "西穀蕎麥茶",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 30
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          },
          {
            "name": "南非國寶茶",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "北風桂花玄米茶",
            "price": 45,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 45
              }
            ]
          }
        ]
      },
      {
        "name": "調",
        "items": [
          {
            "name": "青山綠水",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          },
          {
            "name": "春青菊花",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 55
              }
            ]
          },
          {
            "name": "蕎麥冬露",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "春青冬露",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "菊花冬露",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ]
          },
          {
            "name": "多多綠水",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ]
          }
        ]
      },
      {
        "name": "料",
        "items": [
          {
            "name": "菜燕春青",
            "price": 45,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 45
              }
            ]
          },
          {
            "name": "菜燕奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "杏仁凍春青",
            "price": 45,
            "sizes": [
              {
                "name": "M",
                "price": 40
              },
              {
                "name": "L",
                "price": 45
              }
            ]
          },
          {
            "name": "青茶婚貴奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "琥珀珍珠奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "蕎麥珍珠奶茶",
            "price": 65,
            "sizes": [
              {
                "name": "M",
                "price": 60
              },
              {
                "name": "L",
                "price": 65
              }
            ]
          },
          {
            "name": "青茶凍天蟬那堤",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ]
          },
          {
            "name": "琥珀珍珠天蟬那堤",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ]
          },
          {
            "name": "蕎麥珍珠夏青那堤",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ]
          }
        ]
      },
      {
        "name": "茶",
        "items": [
          {
            "name": "綠水",
            "price": 30,
            "sizes": [
              {
                "name": "M",
                "price": 25
              },
              {
                "name": "L",
                "price": 30
              }
            ]
          },
          {
            "name": "天蟬紅茶",
            "price": 40,
            "sizes": [
              {
                "name": "M",
                "price": 35
              },
              {
                "name": "L",
                "price": 40
              }
            ]
          }
        ]
      },
      {
        "name": "蓋",
        "items": [
          {
            "name": "蕎麥奶蓋 綠水",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "蕎麥奶蓋 玄米茶",
            "price": 65,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 65
              }
            ]
          },
          {
            "name": "海鹽奶蓋 春青",
            "price": 55,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 55
              }
            ]
          },
          {
            "name": "海鹽奶蓋 紅茶",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "海鹽奶蓋 輕蘋香茶",
            "price": 80,
            "sizes": [
              {
                "name": "M",
                "price": 80
              }
            ]
          }
        ]
      },
      {
        "name": "奶",
        "items": [
          {
            "name": "山峰奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "M",
                "price": 45
              },
              {
                "name": "L",
                "price": 50
              }
            ]
          },
          {
            "name": "夏青那堤",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "蕎麥那堤",
            "price": 65,
            "sizes": [
              {
                "name": "M",
                "price": 50
              },
              {
                "name": "L",
                "price": 65
              }
            ]
          },
          {
            "name": "天蟬那堤",
            "price": 65,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 65
              }
            ]
          }
        ]
      },
      {
        "name": "果",
        "items": [
          {
            "name": "白甘蔗春青",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "香橙綠水",
            "price": 60,
            "sizes": [
              {
                "name": "M",
                "price": 55
              },
              {
                "name": "L",
                "price": 60
              }
            ]
          },
          {
            "name": "柳丁綠水",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "紅柚綠水",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "橘子春青",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 70
              }
            ]
          },
          {
            "name": "荔枝春青",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 70
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "note": "含青茶凍"
          },
          {
            "name": "水梨春青",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 70
              },
              {
                "name": "L",
                "price": 75
              }
            ]
          },
          {
            "name": "輕蘋香茶",
            "price": 80,
            "sizes": [
              {
                "name": "M",
                "price": 75
              },
              {
                "name": "L",
                "price": 80
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "yupindian",
    "name": "芋品殿",
    "categories": [
      {
        "name": "招牌芋頭鮮奶飲品",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "芋頭鮮奶",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 60
              },
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "note": "甜度固定"
          },
          {
            "name": "芋頭鮮奶露",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 60
              },
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "note": "西米露｜甜度固定"
          },
          {
            "name": "芋頭鮮奶波波",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、鮮奶綠"
          },
          {
            "name": "芋見泥珍好",
            "price": 80,
            "sizes": [
              {
                "name": "M",
                "price": 70
              },
              {
                "name": "L",
                "price": 80
              }
            ],
            "menuGroup": "飲料",
            "note": "紅豆、珍珠、小芋圓、西米露"
          }
        ]
      },
      {
        "name": "手工小芋圓飲品",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "小芋圓冬瓜",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "小芋圓奶茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "小芋圓奶綠",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "小芋圓奶青",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "小芋圓奶烏",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "小芋圓雙Q奶茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠"
          },
          {
            "name": "小芋圓雙Q奶綠",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠"
          },
          {
            "name": "小芋圓雙Q奶青",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠"
          },
          {
            "name": "小芋圓雙Q奶烏",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠"
          },
          {
            "name": "小芋圓三Q奶茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠、仙草凍"
          },
          {
            "name": "小芋圓三Q奶綠",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠、仙草凍"
          },
          {
            "name": "小芋圓三Q奶青",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠、仙草凍"
          },
          {
            "name": "小芋圓三Q奶烏",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "note": "小芋圓、珍珠、仙草凍"
          }
        ]
      },
      {
        "name": "濃醇奶香飲品",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "四季奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "烏龍青奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "熟成奶茶",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "熟成奶綠",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "台灣珍珠奶茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "台灣珍珠奶綠",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "台灣珍珠奶青",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "台灣珍珠奶烏",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "仙草凍奶茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "仙草凍奶綠",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "仙草凍奶青",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "仙草凍奶烏",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "雙Q奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "雙Q奶綠",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "雙Q奶青",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "雙Q奶烏",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果"
          },
          {
            "name": "三Q奶茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果、仙草凍"
          },
          {
            "name": "三Q奶綠",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果、仙草凍"
          },
          {
            "name": "三Q奶青",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果、仙草凍"
          },
          {
            "name": "三Q奶烏",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "note": "珍珠、椰果、仙草凍"
          }
        ]
      },
      {
        "name": "香醇鮮奶飲品",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "鮮奶紅茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶綠茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶青茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶烏龍",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶冬瓜",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶珍珠紅茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶珍珠綠茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶珍珠青茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶珍珠烏龍",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶珍珠冬瓜",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶仙草凍紅茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶仙草凍綠茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶仙草凍青茶",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶仙草凍烏龍",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶仙草凍冬瓜",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶小芋圓紅茶",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶小芋圓綠茶",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶小芋圓青茶",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶小芋圓烏龍",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶小芋圓冬瓜",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶可可",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "鮮奶抹茶",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "黑糖仙草凍鮮奶",
            "price": 80,
            "sizes": [
              {
                "name": "M",
                "price": 70
              },
              {
                "name": "L",
                "price": 80
              }
            ],
            "menuGroup": "飲料",
            "note": "甜度固定"
          },
          {
            "name": "黑糖珍珠鮮奶",
            "price": 85,
            "sizes": [
              {
                "name": "M",
                "price": 75
              },
              {
                "name": "L",
                "price": 85
              }
            ],
            "menuGroup": "飲料",
            "note": "甜度固定"
          }
        ]
      },
      {
        "name": "招牌芋頭冰沙",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "經典芋頭沙",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          },
          {
            "name": "芋頭沙西米露",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          },
          {
            "name": "芋頭沙紅豆",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          },
          {
            "name": "芋頭沙牛乳",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 60
              },
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          },
          {
            "name": "芋頭沙小芋圓",
            "price": 70,
            "sizes": [
              {
                "name": "M",
                "price": 60
              },
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          }
        ]
      },
      {
        "name": "手打冰沙系列",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "懷舊綠豆沙",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          },
          {
            "name": "綠豆沙牛乳",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          },
          {
            "name": "阿華田可可冰沙",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "甜度固定"
          }
        ]
      },
      {
        "name": "鮮果茶特色飲品",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "梅子綠茶",
            "price": 45,
            "sizes": [
              {
                "name": "L",
                "price": 45
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "蜜戀仙草凍飲",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "鮮檸檬汁",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "多多綠茶",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "冬瓜檸檬",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "冰淇淋紅茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "蜜桃紅烏龍",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "百香QQ綠",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "珍珠、椰果"
          },
          {
            "name": "巨峰葡萄波波",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "寒天"
          },
          {
            "name": "蜂蜜檸檬蘆薈",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "鳳梨四季青茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "鮮柳橙綠茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "葡萄柚綠茶",
            "price": 65,
            "sizes": [
              {
                "name": "L",
                "price": 65
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          }
        ]
      },
      {
        "name": "朵朵奶蓋飲品",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "朵朵奶蓋紅茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "朵朵奶蓋綠茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "朵朵奶蓋青茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "朵朵奶蓋烏龍",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "朵朵奶蓋紅烏龍",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "可可鮮奶朵朵",
            "price": 70,
            "sizes": [
              {
                "name": "L",
                "price": 70
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "芋品奶露朵朵",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          },
          {
            "name": "紫米鮮奶朵朵",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料",
            "only": "cold",
            "note": "紅豆、小芋圓"
          },
          {
            "name": "抹茶鮮奶朵朵",
            "price": 75,
            "sizes": [
              {
                "name": "M",
                "price": 65
              },
              {
                "name": "L",
                "price": 75
              }
            ],
            "menuGroup": "飲料",
            "only": "cold"
          }
        ]
      },
      {
        "name": "原味茗茶",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "熟成紅茶",
            "price": 30,
            "sizes": [
              {
                "name": "L",
                "price": 30
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "四季青茶",
            "price": 35,
            "sizes": [
              {
                "name": "L",
                "price": 35
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "蜜香紅烏龍",
            "price": 35,
            "sizes": [
              {
                "name": "L",
                "price": 35
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "茉香綠茶",
            "price": 30,
            "sizes": [
              {
                "name": "L",
                "price": 30
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "黃金青烏龍茶",
            "price": 35,
            "sizes": [
              {
                "name": "L",
                "price": 35
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "冬瓜冰茶",
            "price": 30,
            "sizes": [
              {
                "name": "L",
                "price": 30
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "冬瓜青",
            "price": 35,
            "sizes": [
              {
                "name": "L",
                "price": 35
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "冬瓜綠",
            "price": 35,
            "sizes": [
              {
                "name": "L",
                "price": 35
              }
            ],
            "menuGroup": "飲料"
          },
          {
            "name": "仙草甘茶",
            "price": 30,
            "sizes": [
              {
                "name": "L",
                "price": 30
              }
            ],
            "menuGroup": "飲料"
          }
        ]
      },
      {
        "name": "冬季限定（杯裝）",
        "menuGroup": "飲料",
        "items": [
          {
            "name": "燒仙草奶茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "hot"
          },
          {
            "name": "燒仙草鮮奶茶",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "hot"
          },
          {
            "name": "小農薑母茶",
            "price": 50,
            "sizes": [
              {
                "name": "L",
                "price": 50
              }
            ],
            "menuGroup": "飲料",
            "only": "hot"
          },
          {
            "name": "小農薑母鮮奶",
            "price": 60,
            "sizes": [
              {
                "name": "L",
                "price": 60
              }
            ],
            "menuGroup": "飲料",
            "only": "hot"
          },
          {
            "name": "桂圓紅棗茶",
            "price": 55,
            "sizes": [
              {
                "name": "L",
                "price": 55
              }
            ],
            "menuGroup": "飲料",
            "only": "hot"
          }
        ]
      },
      {
        "name": "一碗白豆花",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "甜水芋圓豆花",
            "price": 50,
            "sizes": [
              {
                "name": "一般",
                "price": 50
              }
            ],
            "menuGroup": "豆花冰品"
          },
          {
            "name": "芋品豆漿豆花",
            "price": 50,
            "sizes": [
              {
                "name": "一般",
                "price": 50
              }
            ],
            "menuGroup": "豆花冰品",
            "note": "芋頭球"
          },
          {
            "name": "珍珠紅茶豆花",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "note": "綠豆"
          },
          {
            "name": "花生芋圓豆花",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品"
          },
          {
            "name": "幸福豆花",
            "price": 70,
            "sizes": [
              {
                "name": "一般",
                "price": 70
              }
            ],
            "menuGroup": "豆花冰品",
            "note": "芋圓、珍珠、綠豆、花豆、花生"
          },
          {
            "name": "薑汁豆花",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "note": "珍珠、花豆"
          }
        ]
      },
      {
        "name": "一碗仙草冰",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "仙草1號",
            "price": 65,
            "sizes": [
              {
                "name": "一般",
                "price": 65
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "綠豆、芋圓、珍珠、芋頭球"
          },
          {
            "name": "仙草2號",
            "price": 65,
            "sizes": [
              {
                "name": "一般",
                "price": 65
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "花豆、芋圓、珍珠、芋頭球"
          },
          {
            "name": "仙草3號",
            "price": 70,
            "sizes": [
              {
                "name": "一般",
                "price": 70
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "紅豆、芋圓、珍珠、芋頭球"
          },
          {
            "name": "專屬仙草",
            "price": 70,
            "sizes": [
              {
                "name": "一般",
                "price": 70
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "toppingLimit": 4,
            "toppingRequired": true,
            "note": "自選4樣配料"
          }
        ]
      },
      {
        "name": "仙草凍",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "原味仙草凍",
            "price": 30,
            "sizes": [
              {
                "name": "一般",
                "price": 30
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold"
          },
          {
            "name": "珍珠仙草凍",
            "price": 40,
            "sizes": [
              {
                "name": "一般",
                "price": 40
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold"
          },
          {
            "name": "芋圓仙草凍",
            "price": 50,
            "sizes": [
              {
                "name": "一般",
                "price": 50
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold"
          },
          {
            "name": "小芋圓仙草凍",
            "price": 50,
            "sizes": [
              {
                "name": "一般",
                "price": 50
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold"
          },
          {
            "name": "芋頭球仙草凍",
            "price": 50,
            "sizes": [
              {
                "name": "一般",
                "price": 50
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold"
          },
          {
            "name": "雙芋仙草凍",
            "price": 65,
            "sizes": [
              {
                "name": "一般",
                "price": 65
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "紅豆、芋圓、芋頭球"
          },
          {
            "name": "專屬仙草凍",
            "price": 65,
            "sizes": [
              {
                "name": "一般",
                "price": 65
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "toppingLimit": 3,
            "toppingRequired": true,
            "note": "自選3樣配料"
          }
        ]
      },
      {
        "name": "一碗綠豆冰",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "綠豆1號",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "珍珠、芋圓、綠豆"
          },
          {
            "name": "綠豆2號",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "花豆、芋圓、綠豆"
          },
          {
            "name": "綠豆3號",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "紅豆、芋圓、綠豆"
          },
          {
            "name": "專屬綠豆",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "toppingLimit": 3,
            "toppingRequired": true,
            "note": "自選3樣配料"
          }
        ]
      },
      {
        "name": "一碗芋頭冰",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "芋品芋頭冰",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "芋圓、珍珠、西米露"
          },
          {
            "name": "芋見幸福",
            "price": 80,
            "sizes": [
              {
                "name": "一般",
                "price": 80
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "芋圓、紅豆、珍珠、芋頭球、西米露"
          }
        ]
      },
      {
        "name": "一碗暖湯",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "經典燒仙草",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "芋圓、紅豆"
          },
          {
            "name": "黑金燒仙草",
            "price": 65,
            "sizes": [
              {
                "name": "一般",
                "price": 65
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "芋圓、綠豆、花豆、芋頭球"
          },
          {
            "name": "相思紅豆湯",
            "price": 65,
            "sizes": [
              {
                "name": "一般",
                "price": 65
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "紅豆x2、芋圓、珍珠"
          },
          {
            "name": "紫米紅豆湯",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "紫米x2、紅豆、湯圓"
          },
          {
            "name": "紅白湯圓",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "湯圓x2、紅豆、芋圓"
          },
          {
            "name": "芋圓甜湯",
            "price": 60,
            "sizes": [
              {
                "name": "一般",
                "price": 60
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "芋圓x2、紅豆、珍珠"
          },
          {
            "name": "小農薑母湯",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "芋圓、花豆、珍珠"
          },
          {
            "name": "桂圓紅棗湯",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "綠豆、花豆、紅豆"
          },
          {
            "name": "芋見幸福甜湯",
            "price": 80,
            "sizes": [
              {
                "name": "一般",
                "price": 80
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "hot",
            "note": "芋圓、紅豆、珍珠、芋頭球、西米露"
          }
        ]
      },
      {
        "name": "一碗剉冰",
        "menuGroup": "豆花冰品",
        "items": [
          {
            "name": "蔗糖剉冰",
            "price": 55,
            "sizes": [
              {
                "name": "一般",
                "price": 55
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold",
            "note": "芋圓、綠豆、珍珠、芋頭球"
          },
          {
            "name": "芋頭紅豆牛奶剉冰",
            "price": 85,
            "sizes": [
              {
                "name": "一般",
                "price": 85
              }
            ],
            "menuGroup": "豆花冰品",
            "only": "cold"
          }
        ]
      }
    ]
  }
];
var ADDON_OPTIONS = [{"name": "波霸", "price": 5}, {"name": "玉荷椰果", "price": 5}, {"name": "茉綠凍", "price": 10}, {"name": "仙草300條", "price": 15}, {"name": "統一布丁", "price": 15}];
var COCO_ADDON_OPTIONS = [{"name": "珍珠", "price": 10}, {"name": "粉角", "price": 10}, {"name": "布丁", "price": 10}, {"name": "仙草", "price": 10}, {"name": "椰果", "price": 10}, {"name": "西谷米", "price": 10}, {"name": "茉香茶凍", "price": 10}];
var PEAK_ADDON_OPTIONS = [{"name": "琥珀珍珠", "price": 10}, {"name": "蕎麥珍珠", "price": 15}, {"name": "海鹽奶蓋", "price": 20}, {"name": "蕎麥奶蓋", "price": 20}, {"name": "菜燕", "price": 10}, {"name": "青茶凍", "price": 10}, {"name": "青茶婚貴", "price": 10}, {"name": "杏仁凍", "price": 10}];
var PEAK_ICE_OPTIONS = ["正常冰", "少冰", "微冰", "去冰", "常溫", "溫熱"];
var PEAK_SUGAR_OPTIONS = ["正常糖", "少糖", "半糖", "微糖", "一分糖", "無糖"];
var PEAK_COVER_ICE_OPTIONS = ["少冰"];
var PEAK_FRUIT_SUGAR_OPTIONS = ["正常糖", "少糖", "半糖", "微糖", "一分糖"];
var PEAK_WINTER_DEW_SUGAR_OPTIONS = ["正常糖", "少糖", "半糖"];
var YUPINDIAN_DRINK_ADDON_OPTIONS = [{"name": "珍珠", "price": 10}, {"name": "椰果", "price": 10}, {"name": "綠豆", "price": 10}, {"name": "西米露", "price": 10}, {"name": "仙草凍", "price": 10}, {"name": "茶凍", "price": 10}, {"name": "紅豆", "price": 15}, {"name": "蘆薈", "price": 15}, {"name": "紫米", "price": 15}, {"name": "冰淇淋", "price": 15}, {"name": "寒天", "price": 15}, {"name": "小芋圓", "price": 20}, {"name": "芋頭泥", "price": 20}];
var YUPINDIAN_DESSERT_ADDON_OPTIONS = [{"name": "綠豆", "price": 10}, {"name": "花豆", "price": 10}, {"name": "珍珠", "price": 10}, {"name": "椰果", "price": 10}, {"name": "西米露", "price": 10}, {"name": "仙草凍", "price": 10}, {"name": "茶凍", "price": 10}, {"name": "冰淇淋", "price": 15}, {"name": "紅豆", "price": 15}, {"name": "寒天", "price": 15}, {"name": "花生", "price": 15}, {"name": "紫米", "price": 15}, {"name": "蘆薈", "price": 15}, {"name": "芋圓", "price": 20}, {"name": "小芋圓", "price": 20}, {"name": "湯圓", "price": 20}, {"name": "芋頭球", "price": 20}, {"name": "芋頭泥", "price": 20}];
var YUPINDIAN_ADDON_OPTIONS = YUPINDIAN_DRINK_ADDON_OPTIONS;
var YUPINDIAN_SPECIAL_TOPPING_OPTIONS = [{"name": "綠豆", "price": 0}, {"name": "花豆", "price": 0}, {"name": "紅豆", "price": 0}, {"name": "珍珠", "price": 0}, {"name": "西米露", "price": 0}, {"name": "仙草凍", "price": 0}, {"name": "茶凍", "price": 0}, {"name": "椰果", "price": 0}, {"name": "蘆薈", "price": 0}, {"name": "小芋圓", "price": 0}, {"name": "芋圓", "price": 0}, {"name": "芋頭球", "price": 0}, {"name": "芋頭泥", "price": 0}, {"name": "湯圓", "price": 0}, {"name": "寒天", "price": 0}, {"name": "紫米", "price": 0}];
var YUPINDIAN_ICE_OPTIONS = ["正常冰", "少冰", "微冰", "去冰", "常溫", "熱"];
var YUPINDIAN_SUGAR_OPTIONS = ["100%", "70%", "50%", "30%", "0%"];
var ICE_OPTIONS = ["正常冰", "少冰", "微冰", "去冰", "完全去冰"];
var CHAHI_SUGAR_OPTIONS = ["七分糖", "五分糖", "三分糖", "一分糖", "無糖"];
var COCO_SUGAR_OPTIONS = ["標準糖", "7分糖", "5分糖", "3分糖", "無糖"];

var ORDER_HEADERS = [
  'id','createdAt','brand','name','category','drink','size','drinkPrice',
  'temperature','ice','sugar','addonsJson','addonsText','extraText','total',
  'status','settledAt','groupName'
];

function setup() {
  var ss = getSpreadsheet_();
  initOrdersSheet_(ss);
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty(ACTIVE_BRANDS_PROP)) {
    props.setProperty(ACTIVE_BRANDS_PROP, 'chahi');
  }
  if (!props.getProperty(ORDER_GROUP_NAME_PROP)) {
    props.setProperty(ORDER_GROUP_NAME_PROP, defaultOrderGroupName_());
  }
  Logger.log('訂單資料表：' + ss.getUrl());
  return ss.getUrl();
}

function doGet(e) {
  var payload = parseRequestPayload_(e, false);
  if (!payload.action) payload.action = 'menu.list';
  return jsonResponse_(handleApi_(payload), e);
}

function doPost(e) {
  var payload = parseRequestPayload_(e, true);
  return jsonResponse_(handleApi_(payload), e);
}

function parseRequestPayload_(e, isPost) {
  e = e || {};
  var params = e.parameter || {};
  var payload = {};

  if (isPost && e.postData && e.postData.contents) {
    try {
      payload = JSON.parse(e.postData.contents);
      return payload || {};
    } catch (err) {
      throw new Error('POST body 不是有效 JSON：' + err.message);
    }
  }

  if (params.payload) {
    try {
      payload = JSON.parse(params.payload);
      return payload || {};
    } catch (err2) {
      throw new Error('payload 不是有效 JSON：' + err2.message);
    }
  }

  payload.action = params.action || '';
  Object.keys(params).forEach(function(key) {
    if (key !== 'action' && key !== 'callback' && key !== '_') {
      payload[key] = params[key];
    }
  });
  return payload;
}

function jsonResponse_(response, e) {
  var json = JSON.stringify(response);
  var callback = e && e.parameter && e.parameter.callback;

  if (callback) {
    if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) callback = 'callback';
    return ContentService
      .createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService
    .createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function callApi(payload) {
  return handleApi_(payload || {});
}

function handleApi_(payload) {
  try {
    var action = payload.action;

    if (action === 'api.ping') {
      return ok_({ service: 'drink-order-api', version: 'json-api-v1', time: new Date().toISOString() });
    }

    if (action === 'menu.list') {
      return ok_({
        brands: BRAND_DATA,
        chahiAddons: ADDON_OPTIONS,
        cocoAddons: COCO_ADDON_OPTIONS,
        peakAddons: PEAK_ADDON_OPTIONS,
        yupindianAddons: YUPINDIAN_ADDON_OPTIONS,
        yupindianDrinkAddons: YUPINDIAN_DRINK_ADDON_OPTIONS,
        yupindianDessertAddons: YUPINDIAN_DESSERT_ADDON_OPTIONS,
        yupindianSpecialToppings: YUPINDIAN_SPECIAL_TOPPING_OPTIONS,
        iceOptions: ICE_OPTIONS,
        peakIceOptions: PEAK_ICE_OPTIONS,
        yupindianIceOptions: YUPINDIAN_ICE_OPTIONS,
        chahiSugarOptions: CHAHI_SUGAR_OPTIONS,
        cocoSugarOptions: COCO_SUGAR_OPTIONS,
        peakSugarOptions: PEAK_SUGAR_OPTIONS,
        yupindianSugarOptions: YUPINDIAN_SUGAR_OPTIONS,
        settings: getSettings_()
      });
    }

    if (action === 'settings.get') {
      return ok_(getSettings_());
    }

    if (action === 'settings.update') {
      return ok_(updateSettings_(payload.activeBrandIds || [], payload.orderGroupName));
    }

    if (action === 'orders.list') {
      return ok_(getOrdersPayload_(payload.status || 'active'));
    }

    if (action === 'orders.create') {
      return ok_({ order: createOrder_(payload.order || {}) });
    }

    if (action === 'orders.update') {
      if (!payload.id) {
        return ok_({ order: createOrder_(payload.order || {}) });
      }
      return ok_({ order: updateOrder_(payload.id, payload.order || {}) });
    }

    if (action === 'orders.delete') {
      return ok_({ deleted: deleteOrder_(payload.id) });
    }

    if (action === 'orders.deleteGroup') {
      return ok_(deleteOrderGroup_(payload || {}));
    }

    if (action === 'orders.clear') {
      clearOrders_();
      return ok_(getOrdersPayload_('active'));
    }

    if (action === 'orders.settle') {
      return ok_(settleOrders_());
    }

    return fail_('未知的 API action：' + action);
  } catch (err) {
    return fail_(err.message || String(err));
  }
}

function defaultOrderGroupName_() {
  return Utilities.formatDate(new Date(), 'Asia/Taipei', 'yyyy/MM/dd HH:mm') + ' 訂單';
}

function currentOrderGroupName_() {
  var name = String(PropertiesService.getScriptProperties().getProperty(ORDER_GROUP_NAME_PROP) || '').trim();
  return name || defaultOrderGroupName_();
}

function getSettings_() {
  var props = PropertiesService.getScriptProperties();
  var raw = props.getProperty(ACTIVE_BRANDS_PROP) || 'chahi';
  var ids = raw.split(',').filter(function(x) { return x; });
  if (!ids.length) ids = ['chahi'];

  var groupName = String(props.getProperty(ORDER_GROUP_NAME_PROP) || '').trim();
  if (!groupName) {
    groupName = defaultOrderGroupName_();
    props.setProperty(ORDER_GROUP_NAME_PROP, groupName);
  }

  return {
    activeBrandIds: ids,
    orderGroupName: groupName
  };
}

function updateSettings_(ids, orderGroupName) {
  var valid = [];
  ids = Array.isArray(ids) ? ids : [];

  for (var i = 0; i < ids.length; i++) {
    if (findBrand_(ids[i]) && valid.indexOf(ids[i]) < 0) {
      valid.push(ids[i]);
    }
  }

  if (!valid.length) valid = ['chahi'];

  var groupName = String(orderGroupName || '').trim();
  if (!groupName) groupName = defaultOrderGroupName_();

  var props = PropertiesService.getScriptProperties();
  props.setProperty(ACTIVE_BRANDS_PROP, valid.join(','));
  props.setProperty(ORDER_GROUP_NAME_PROP, groupName);

  // 未結算的本次訂單應該永遠跟著目前開團名稱。
  // 例如本來叫「666666」，尚未結算前改成「開團」，
  // 既有 active 訂單也會同步改成「開團」。
  syncActiveOrderGroupName_(groupName);

  return getSettings_();
}

function syncActiveOrderGroupName_(groupName) {
  groupName = String(groupName || currentOrderGroupName_()).trim();
  if (!groupName) groupName = currentOrderGroupName_();

  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) return 0;

  var rowCount = lastRow - 1;
  var rows = sheet.getRange(2, 1, rowCount, ORDER_HEADERS.length).getValues();
  var changed = 0;

  for (var i = 0; i < rows.length; i++) {
    var status = String(rows[i][15] || 'active');

    if (status === 'active' && String(rows[i][17] || '') !== groupName) {
      rows[i][17] = groupName;
      changed++;
    }
  }

  if (changed > 0) {
    sheet.getRange(2, 1, rowCount, ORDER_HEADERS.length).setValues(rows);
  }

  return changed;
}


function createOrder_(clientOrder) {
  var sheet = initOrdersSheet_(getSpreadsheet_());
  var normalized = normalizeOrder_(clientOrder);
  sheet.appendRow(orderToRow_(normalized));
  return normalized;
}

function updateOrder_(id, clientOrder) {
  if (!id) throw new Error('缺少訂單 id');

  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) throw new Error('找不到可修改的訂單');

  var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();

  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(id)) {
      var row = i + 2;
      var oldCreatedAt = sheet.getRange(row, 2).getValue();
      var oldStatus = sheet.getRange(row, 16).getValue();
      var oldSettledAt = sheet.getRange(row, 17).getValue();
      var oldGroupName = sheet.getRange(row, 18).getValue();

      var normalized = normalizeOrder_(clientOrder);

      normalized.id = String(id);
      normalized.createdAt = oldCreatedAt instanceof Date
        ? oldCreatedAt.toISOString()
        : String(oldCreatedAt || normalized.createdAt);

      // 重要：修改歷史訂單時不能變回本次訂單，也不能換掉原本訂單名稱。
      normalized.status = String(oldStatus || normalized.status || 'active');
      normalized.settledAt = oldSettledAt instanceof Date
        ? oldSettledAt.toISOString()
        : String(oldSettledAt || '');
      normalized.groupName = String(oldGroupName || normalized.groupName || currentOrderGroupName_());

      sheet.getRange(row, 1, 1, ORDER_HEADERS.length).setValues([orderToRow_(normalized)]);
      return normalized;
    }
  }

  throw new Error('找不到訂單：' + id);
}

function peakIceOptions_(category, item) {
  return category.name === '蓋' ? PEAK_COVER_ICE_OPTIONS : PEAK_ICE_OPTIONS;
}

function peakSugarOptions_(category, item) {
  if (category.name === '果') return PEAK_FRUIT_SUGAR_OPTIONS;
  if (category.name === '調' && item.name.indexOf('冬露') !== -1) return PEAK_WINTER_DEW_SUGAR_OPTIONS;
  return PEAK_SUGAR_OPTIONS;
}

function normalizeOrder_(clientOrder) {
  var brandId = String(clientOrder.brandId || 'chahi');
  var brand = findBrand_(brandId);
  if (!brand) throw new Error('找不到品牌：' + brandId);

  var name = String(clientOrder.name || '').trim();
  if (!name) throw new Error('請輸入姓名');

  var drinkInfo = findDrink_(brandId, String(clientOrder.drink || ''));
  if (!drinkInfo) throw new Error('找不到飲品：' + clientOrder.drink);

  var size = findSize_(drinkInfo.item, clientOrder.size);
  var noIceSugar = brandId === 'yupindian' && drinkInfo.item.menuGroup === '豆花冰品';

  var temp = String(clientOrder.temperature || '冷').replace('飲', '');
  if (temp !== '冷' && temp !== '熱') temp = '冷';
  if (drinkInfo.item.only === 'cold') temp = '冷';
  if (drinkInfo.item.only === 'hot') temp = '熱';

  var iceOptions = brandId === 'yupindian' ? YUPINDIAN_ICE_OPTIONS : (brandId === 'peaktea' ? peakIceOptions_(drinkInfo.category, drinkInfo.item) : ICE_OPTIONS);
  var ice = noIceSugar ? '' : (temp === '熱' ? '熱飲' : String(clientOrder.ice || iceOptions[0]));
  if (!noIceSugar && temp === '冷' && iceOptions.indexOf(ice) < 0) ice = iceOptions[0];

  var sugarOptions = brandId === 'yupindian' ? YUPINDIAN_SUGAR_OPTIONS : (brandId === 'peaktea' ? peakSugarOptions_(drinkInfo.category, drinkInfo.item) : (brandId === 'coco' ? COCO_SUGAR_OPTIONS : CHAHI_SUGAR_OPTIONS));
  var sugar = noIceSugar ? '' : String(clientOrder.sugar || sugarOptions[0]);
  if (!noIceSugar && sugarOptions.indexOf(sugar) < 0) sugar = sugarOptions[0];

  var addonOptions = brandId === 'yupindian' ? (drinkInfo.item.toppingLimit ? YUPINDIAN_SPECIAL_TOPPING_OPTIONS : (drinkInfo.item.menuGroup === '豆花冰品' ? YUPINDIAN_DESSERT_ADDON_OPTIONS : YUPINDIAN_DRINK_ADDON_OPTIONS)) : (brandId === 'peaktea' ? PEAK_ADDON_OPTIONS : (brandId === 'coco' ? COCO_ADDON_OPTIONS : ADDON_OPTIONS));
  var requested = Array.isArray(clientOrder.addons) ? clientOrder.addons : [];
  var addons = [];

  for (var i = 0; i < requested.length; i++) {
    var addonName = typeof requested[i] === 'string' ? requested[i] : requested[i].name;

    for (var j = 0; j < addonOptions.length; j++) {
      if (addonOptions[j].name === addonName) {
        addons.push({ name: addonOptions[j].name, price: addonOptions[j].price });
      }
    }
  }

  if (brandId === 'yupindian' && drinkInfo.item.toppingLimit) {
    var needCount = Number(drinkInfo.item.toppingLimit || 0);
    if (addons.length !== needCount) {
      throw new Error('此品項請選擇 ' + needCount + ' 樣配料');
    }
  }

  var addonsText = addons.length
    ? addons.map(function(a) { return a.price ? a.name + ' +$' + a.price : a.name; }).join('、')
    : '無';

  var extra = (temp === '冷' && ice === '去冰' && drinkInfo.item.noIceExtra)
    ? Number(drinkInfo.item.noIceExtra)
    : 0;

  var total = Number(size.price || drinkInfo.item.price || 0) + extra;
  for (var k = 0; k < addons.length; k++) total += Number(addons[k].price);

  return {
    id: Utilities.getUuid(),
    createdAt: new Date().toISOString(),
    brand: brand.name,
    groupName: currentOrderGroupName_(),
    name: name,
    category: drinkInfo.category.name,
    drink: drinkInfo.item.name,
    size: size.name || '一般',
    drinkPrice: Number(size.price || drinkInfo.item.price || 0),
    temperature: temp + '飲',
    ice: ice,
    sugar: sugar,
    addons: addons,
    addonsText: addonsText,
    extraText: extra ? '去冰加價 +$' + extra : '無',
    total: total,
    status: 'active',
    settledAt: ''
  };
}

function orderToRow_(order) {
  return [
    order.id,
    order.createdAt,
    order.brand,
    order.name,
    order.category,
    order.drink,
    order.size,
    order.drinkPrice,
    order.temperature,
    order.ice,
    order.sugar,
    JSON.stringify(order.addons),
    order.addonsText,
    order.extraText,
    order.total,
    order.status || 'active',
    order.settledAt || '',
    order.groupName || currentOrderGroupName_()
  ];
}

function listOrders_(status) {
  status = status || 'active';

  if (status === 'active' || status === 'all') {
    syncActiveOrderGroupName_(currentOrderGroupName_());
  }

  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) return [];

  var rows = sheet.getRange(2, 1, lastRow - 1, ORDER_HEADERS.length).getValues();
  var orders = [];

  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (!r[0]) continue;

    var rowStatus = String(r[15] || 'active');
    if (status !== 'all' && rowStatus !== status) continue;

    var addons = [];
    try {
      addons = r[11] ? JSON.parse(r[11]) : [];
    } catch (err) {
      addons = [];
    }

    orders.push({
      id: String(r[0]),
      createdAt: r[1] instanceof Date ? r[1].toISOString() : String(r[1] || ''),
      brand: String(r[2] || ''),
      name: String(r[3] || ''),
      category: String(r[4] || ''),
      drink: String(r[5] || ''),
      size: String(r[6] || '一般'),
      drinkPrice: Number(r[7] || 0),
      temperature: String(r[8] || ''),
      ice: String(r[9] || ''),
      sugar: String(r[10] || ''),
      addons: addons,
      addonsText: String(r[12] || '無'),
      extraText: String(r[13] || '無'),
      total: Number(r[14] || 0),
      status: rowStatus,
      settledAt: r[16] instanceof Date ? r[16].toISOString() : String(r[16] || ''),
      groupName: String(r[17] || '未命名訂單')
    });
  }

  orders.reverse();
  return orders;
}

function getOrdersPayload_(status) {
  var orders = listOrders_(status || 'active');
  var total = 0;

  for (var i = 0; i < orders.length; i++) {
    total += Number(orders[i].total || 0);
  }

  return {
    orders: orders,
    stats: {
      orderCount: orders.length,
      cupCount: orders.length,
      total: total,
      status: status || 'active'
    }
  };
}

function clearOrders_() {
  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) return;

  var rows = sheet.getRange(2, 1, lastRow - 1, ORDER_HEADERS.length).getValues();

  for (var i = rows.length - 1; i >= 0; i--) {
    if (String(rows[i][15] || 'active') === 'active') {
      sheet.deleteRow(i + 2);
    }
  }
}

function settleOrders_() {
  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) return getOrdersPayload_('history');

  var now = new Date().toISOString();
  var groupName = currentOrderGroupName_();
  var rows = sheet.getRange(2, 1, lastRow - 1, ORDER_HEADERS.length).getValues();
  var changed = 0;

  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][15] || 'active') === 'active') {
      rows[i][15] = 'history';
      rows[i][16] = now;
      rows[i][17] = rows[i][17] || groupName;
      changed++;
    }
  }

  if (rows.length) {
    sheet.getRange(2, 1, rows.length, ORDER_HEADERS.length).setValues(rows);
  }

  var nextGroupName = defaultOrderGroupName_();
  PropertiesService.getScriptProperties().setProperty(ORDER_GROUP_NAME_PROP, nextGroupName);

  var payload = getOrdersPayload_('history');
  payload.settledCount = changed;
  payload.settledAt = now;
  payload.groupName = groupName;
  payload.nextGroupName = nextGroupName;
  return payload;
}

function deleteOrder_(id) {
  if (!id) return false;

  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) return false;

  var ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();

  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(id)) {
      sheet.deleteRow(i + 2);
      return true;
    }
  }

  return false;
}


function normalizeDateString_(value) {
  if (value instanceof Date) return value.toISOString();
  return String(value || '');
}

function deleteOrderGroup_(payload) {
  var status = String(payload.status || 'active');
  var groupName = String(payload.groupName || '');
  var settledAt = String(payload.settledAt || '');

  var sheet = initOrdersSheet_(getSpreadsheet_());
  var lastRow = sheet.getLastRow();

  if (lastRow <= 1) {
    return {
      deletedCount: 0,
      status: status,
      groupName: groupName,
      settledAt: settledAt
    };
  }

  var rows = sheet.getRange(2, 1, lastRow - 1, ORDER_HEADERS.length).getValues();
  var deletedCount = 0;

  for (var i = rows.length - 1; i >= 0; i--) {
    var rowStatus = String(rows[i][15] || 'active');
    var rowSettledAt = normalizeDateString_(rows[i][16]);
    var rowGroupName = String(rows[i][17] || '未命名訂單');

    var shouldDelete = false;

    if (status === 'active') {
      shouldDelete = rowStatus === 'active';
    } else if (status === 'history') {
      shouldDelete =
        rowStatus === 'history' &&
        rowGroupName === groupName &&
        rowSettledAt === settledAt;
    }

    if (shouldDelete) {
      sheet.deleteRow(i + 2);
      deletedCount++;
    }
  }

  return {
    deletedCount: deletedCount,
    status: status,
    groupName: groupName,
    settledAt: settledAt
  };
}

function findBrand_(id) {
  for (var i = 0; i < BRAND_DATA.length; i++) {
    if (BRAND_DATA[i].id === id) return BRAND_DATA[i];
  }
  return null;
}

function findDrink_(brandId, drinkName) {
  var brand = findBrand_(brandId);
  if (!brand) return null;

  for (var c = 0; c < brand.categories.length; c++) {
    var category = brand.categories[c];

    for (var i = 0; i < category.items.length; i++) {
      if (category.items[i].name === drinkName) {
        return { category: category, item: category.items[i] };
      }
    }
  }

  return null;
}

function findSize_(item, sizeName) {
  var sizes = item.sizes && item.sizes.length
    ? item.sizes
    : [{ name: '一般', price: item.price }];

  for (var i = 0; i < sizes.length; i++) {
    if (String(sizes[i].name) === String(sizeName)) return sizes[i];
  }

  return sizes[0];
}

function getSpreadsheet_() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function initOrdersSheet_(ss) {
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  sheet.getRange(1, 1, 1, ORDER_HEADERS.length).setValues([ORDER_HEADERS]);
  sheet.setFrozenRows(1);
  return sheet;
}

function ok_(data) {
  return { ok: true, data: data };
}

function fail_(message) {
  return { ok: false, error: message };
}
