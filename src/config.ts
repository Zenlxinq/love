import type { Gift, Text } from './gift'
export type GiftConfig = Gift
export type GiftText = Text
export type Photo = Gift['photos'][number]
export type Coupon = Gift['coupons'][number]
