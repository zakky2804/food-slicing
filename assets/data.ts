import MessageIcon from "@/assets/sosials/instagram.svg";
import InstagramIcon from "@/assets/sosials/message.svg";
import WamIcon from "@/assets/sosials/wa.svg";
import TelegramIcon from "@/assets/sosials/telegram.svg";

import Service1Image from "@/assets/img/service-img-1.svg";
import Service2Image from "@/assets/img/service-img-2.svg";
import Service3Image from "@/assets/img/service-img-3.svg";

import Menu1Image from "@/assets/img/menu-1.png";
import Menu2Image from "@/assets/img/menu-2.png";
import Menu3Image from "@/assets/img/menu-3.png";
import Menu4Image from "@/assets/img/menu-4.png";
import Menu5Image from "@/assets/img/menu-5.png";
import Menu6Image from "@/assets/img/menu-6.png";
import Menu7Image from "@/assets/img/menu-7.png";
import Menu8Image from "@/assets/img/menu-8.png";
import Menu9Image from "@/assets/img/menu-9.png";
import Menu10Image from "@/assets/img/menu-10.png";

import Review1Image from "@/assets/img/reviews-img-1.png";
import Review2Image from "@/assets/img/reviews-img-2.png";
import Review3Image from "@/assets/img/reviews-img-3.png";

interface Social {
  id: number;
  name: string;
  icon: any;
}

export const SocialIconData: Social[] = [
  {
    id: 1,
    name: "Message",
    icon: MessageIcon,
  },
  {
    id: 2,
    name: "Instagram",
    icon: InstagramIcon,
  },
  {
    id: 3,
    name: "What Up",
    icon: WamIcon,
  },
  {
    id: 4,
    name: "Telegram",
    icon: TelegramIcon,
  },
];

export const ServicesData = [
  {
    id: 1,
    name: "Easy To Order",
    delay: "",
    description: "You only need a few steps in ordering food.",
    image: Service1Image,
  },
  {
    id: 2,
    name: "Fastest Delivery",
    delay: "motion-delay-100",
    description: "Always delivered on time and even faster.",
    image: Service2Image,
  },
  {
    id: 3,
    name: "Best Quality",
    delay: "motion-delay-150",
    description: "Not only fast for us quality is also number one.",
    image: Service3Image,
  },
];

export const PopularMenuData = [
  {
    id: 1,
    name: "Meat Burger",
    weight: "10g",
    price: 9.99,
    image: Menu1Image,
  },
  {
    id: 2,
    name: "Grill Burger",
    weight: "10g",
    price: 9.99,
    image: Menu2Image,
  },
  {
    id: 3,
    name: "Pepperoni Pizza",
    weight: "10g",
    price: 9.99,
    image: Menu3Image,
  },
  {
    id: 4,
    name: "Margherita Pizza",
    weight: "10g",
    price: 9.99,
    image: Menu4Image,
  },
  {
    id: 5,
    name: "Soda Glass",
    weight: "10ml",
    price: 9.99,
    image: Menu5Image,
  },
  {
    id: 6,
    name: "Refreshing Lemonade",
    weight: "10ml",
    price: 9.99,
    image: Menu6Image,
  },
  {
    id: 7,
    name: "Cheese Potatoes",
    weight: "10g",
    price: 9.99,
    image: Menu7Image,
  },
  {
    id: 8,
    name: "Spicy Potatoes",
    weight: "10g",
    price: 9.99,
    image: Menu8Image,
  },
  {
    id: 9,
    name: "Mixed Salad",
    weight: "10g",
    price: 9.99,
    image: Menu9Image,
  },
  {
    id: 10,
    name: "Healthy Salad",
    weight: "10g",
    price: 9.99,
    image: Menu10Image,
  },
];

export const ReviewsData = [
  {
    id: 1,
    name: "Aliz Doe",
    image: Review1Image,
    quote:
      "Food is the best. Besides the many and delicious meals, the service is also very good, especially in the very fast delivery. I highly recommend food to you.",
  },
  {
    id: 2,
    name: "Emy Hawkins",
    image: Review2Image,
    quote:
      "The food here is exceptional. Every meal is delicious, and the service is top-notch with super quick delivery. I definitely recommend trying their food.",
  },
  {
    id: 3,
    name: "Anna Wlhix",
    image: Review3Image,
    quote:
      "Food is truly amazing. Not only are the dishes tasty and full of variety, but the service is excellent with incredibly fast delivery. I highly recommend their food to everyone.",
  },
];
