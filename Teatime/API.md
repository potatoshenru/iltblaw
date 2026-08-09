# API Actions

## api.ping
```json
{"action":"api.ping"}
```

## menu.list
```json
{"action":"menu.list"}
```

## settings.get
```json
{"action":"settings.get"}
```

## settings.update
```json
{
  "action":"settings.update",
  "activeBrandIds":["chahi","coco","peaktea","yupindian"],
  "orderGroupName":"下午茶"
}
```

## orders.list
```json
{"action":"orders.list","status":"active"}
```

status 可用：`active`、`history`、`all`

## orders.create
```json
{
  "action":"orders.create",
  "order":{
    "brandId":"coco",
    "name":"Dustin",
    "drink":"珍珠奶茶",
    "size":"M",
    "temperature":"冷飲",
    "ice":"正常冰",
    "sugar":"標準糖",
    "addons":[{"name":"珍珠","price":10}]
  }
}
```

## orders.update
```json
{"action":"orders.update","id":"order-id","order":{}}
```

## orders.delete
```json
{"action":"orders.delete","id":"order-id"}
```

## orders.clear
```json
{"action":"orders.clear"}
```

## orders.settle
```json
{"action":"orders.settle"}
```

## orders.deleteGroup
```json
{"action":"orders.deleteGroup","status":"active"}
```

```json
{
  "action":"orders.deleteGroup",
  "status":"history",
  "groupName":"下午茶",
  "settledAt":"2026-08-09T12:00:00.000Z"
}
```
