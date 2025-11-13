import { defineStore } from 'pinia'

const plate = (label, fill) =>
  `data:image/svg+xml;utf8,${
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'>
        <defs>
          <radialGradient id='g' cx='50%' cy='50%' r='60%'>
            <stop offset='0%' stop-color='#222' />
            <stop offset='100%' stop-color='${fill}' />
          </radialGradient>
        </defs>
        <circle cx='200' cy='200' r='190' fill='url(#g)'/>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
              font-size='20' fill='#ddd' font-family='Inter, Arial, sans-serif'>${label}</text>
      </svg>`
    )
  }`

const initialProducts = [
  {
    id: 1,
    name: 'Устрицы по рокфеллеровски',
    price: 2700,
    shortDescription: 'Запечённые устрицы под сливочно-шпинатным соусом.',
    fullDescription: 'Классический соус с зеленью и лёгкой цитрусовой нотой, запекаем до деликатной корочки. Подаём с лимоном.',
    image: plate('Устрицы', '#1b1b1b'),
  },
  {
    id: 2,
    name: 'Свиные ребрышки на гриле с зеленью',
    price: 1600,
    weight: '450 г',
    shortDescription: 'Маринованные ребрышки, дымный гриль и травы.',
    fullDescription: 'Медовый маринад, розмарин и тимьян, томим до мягкости и обжариваем до румяной глазури.',
    image: plate('Рёбрышки', '#1a1714')
  },
  {
    id: 3,
    name: 'Креветки по-королевски в лимонном соке',
    price: 1820,
    weight: '300 г',
    shortDescription: 'Крупные креветки с лимоном и чесночным маслом.',
    fullDescription: 'Быстрый обжиг на сковороде, соус из сливочного масла, чеснока и свежевыжатого лимона.',
    image: plate('Креветки', '#1b1410')
  },
  {
    id: 4,
    name: 'Утка по-пекински с соусом хойсин',
    price: 2450,
    weight: '380 г',
    shortDescription: 'Хрустящая кожа, сочное мясо, тонкие лепёшки.',
    fullDescription: 'Подаём с огурцом, зелёным луком и соусом хойсин; идеальный баланс сладости и соли.',
    image: plate('Утка', '#171819')
  },
  {
    id: 5,
    name: 'Стейк рибай, средняя прожарка',
    price: 3200,
    weight: '320 г',
    shortDescription: 'Мраморная говядина, соль, перец, отдых под фольгой.',
    fullDescription: 'Жарим до медиум, добавляем сливочное масло, чеснок и тимьян. Подаём с соусом демиглас.',
    image: plate('Стейк', '#181414')
  },
  {
    id: 6,
    name: 'Салат с лососем и авокадо',
    price: 980,
    weight: '260 г',
    shortDescription: 'Нежный лосось, спелый авокадо и цитрусовая заправка.',
    fullDescription: 'Микс салатов, огурец, кунжут; лёгкая заправка на основе лимона и оливкового масла.',
    image: plate('Салат', '#131a18')
  },
  {
    id: 7,
    name: 'Крем-суп из тыквы с пармезаном',
    price: 720,
    weight: '300 мл',
    shortDescription: 'Сладость тыквы и сливочная текстура.',
    fullDescription: 'Запекаем тыкву с морковью, пробиваем со сливками, подаём с тёртым пармезаном и тыквенными семечками.',
    image: plate('Тыква', '#1a1610'),
  },
  {
    id: 8,
    name: 'Панна котта с ягодным соусом',
    price: 560,
    weight: '180 г',
    shortDescription: 'Итальянский десерт с ванилью и ягодами.',
    fullDescription: 'Нежная сливочная текстура, кисло-сладкий соус из малины и клубники, немного мяты.',
    image: plate('Десерт', '#191316')
  }
]

export const useProductsStore = defineStore('products', {
  state: () => ({ products: initialProducts }),
  getters: {
    byId: (s) => (id) => s.products.find(p => p.id === Number(id))
  }
})