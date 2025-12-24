import type {ICourse} from "@/types/course.interface";

// const courses: ICourse[] = [
//     {
//         id: "1",
//         title: "Программирование для малышей (4-6 лет)",
//         description: "Знакомство с основами логики и программирования через веселые игры и интерактивные задания. Развиваем мышление и креативность с помощью ScratchJr и аналогичных платформ.",
//         imageUrl: "https://nnov.hse.ru/data/2021/01/12/1347313026/3iStock-1218524115.jpg"
//     },
//     {
//         id: "2",
//         title: "Создание игр на Scratch (7-9 лет)",
//         description: "Дети научатся создавать собственные анимации и простые игры в визуальной среде программирования. Развиваем алгоритмическое мышление и основы компьютерной грамотности.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x854/1b78852e21b0b549c30e23b1dae0452f-l-215839437619izohphusa9mvptzurdf75doidn9xef2hjnlrhymwnbfq1eqaqixv4vow2an91elytprphv5skxvtvcs2vazvmgppxx4zodxhmba.jpg"
//     },
//     {
//         id: "3",
//         title: "Веб-разработка для подростков (10-12 лет)",
//         description: "Основы HTML, CSS и JavaScript через создание собственных веб-страниц. Учимся создавать интерактивные сайты и понимать принципы работы интернета.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x854/nic-board-4608x3072-42002-21579246195ioirwxftqbafrnmzilq3l6hg8idnqhocxfcpgqi23ciq1ixke6cxsej7rnfrmiua5bowyxjj6owtklirsr4vqqpogyxqhpqhtsrc.jpg"
//     },
//     {
//         id: "4",
//         title: "Python для школьников (12-14 лет)",
//         description: "Изучение одного из самых популярных языков программирования через создание игр, приложений и решение практических задач. Отличная подготовка к будущей IT-карьере.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x853/11597038363fad376wneefdnzxkyg2erqu2xr2hwhzptdp8yxpcn4prtxrqpkdptpfjw1hyy85j9r0hzltfum1mphncxkqxdd2f7y68qz0aynmx.jpg?size=medium"
//     },
//     {
//         id: "5",
//         title: "Мобильная разработка (13-15 лет)",
//         description: "Создание мобильных приложений для Android и iOS. Изучаем основы дизайна интерфейсов и программирования на современных платформах.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x960/the-class-3264x2448-43131-21579068764vynmner0qgoqkgvblxqwlsseysnb6qyjs7vcrdihehzhnjbmehtoszbvknjhzxkd4dx3pccs5di8rncxybxlyeej9godquhmdirz.jpg?size=medium"
//     },
//     {
//         id: "6",
//         title: "Робототехника и Arduino (10-13 лет)",
//         description: "Практический курс по созданию и программированию роботов. Изучаем электронику, мехатронику и основы автоматизации через увлекательные проекты.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x854/g-library-3000x2000-23071-21579068737uvlm8lgnxqlxunkrhhjaflld3pee7sflsdvphqyfd4dcxvp1unzkz0p1coksjh0gcffguvqt9bppuztu7w1hmdom9bbfnvzn94xz.jpg?size=medium"
//     },
//     {
//         id: "7",
//         title: "Дизайн и графика для детей (8-11 лет)",
//         description: "Основы графического дизайна, работа с цветом и композицией. Создание собственных иллюстраций, логотипов и дизайн-проектов в простых программах.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x854/os-school-5184x3456-22588-215790687315tf7ctzj1ocahv7lo2pz6bsypwg08ctcoxyjltgmlt0oqvpcyu9yglyoj72j7poijbfdfwgesb4g6qhw3phsdm052ccsqlh952eg.jpg?size=medium"
//     },
//     {
//         id: "8",
//         title: "3D-моделирование (11-14 лет)",
//         description: "Создание трехмерных объектов и персонажей в Blender и Tinkercad. Учимся основам 3D-дизайна и подготовке моделей для печати на 3D-принтере.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x854/classroom-5616x3744-28158-215790687231qarammoq5dh1qbm07tiodflsb9ommppor6uxhfm2byfqn8jsewj0fprd2x1a4k4dvawsehmvuvreyhouohmpdugchhetb4ocfaf.jpg?size=medium"
//     },
//     {
//         id: "9",
//         title: "Кибербезопасность для подростков (14-16 лет)",
//         description: "Основы цифровой безопасности, защита персональных данных и этичное использование технологий. Практические навыки безопасной работы в интернете.",
//         imageUrl: "https://www.perfectstock.ru/files/preview/1280x854/1b09ccb558e726373c41edd08e8f525a-l-21583940575h8g1px8qznkug63l982qh7z48np0jwh8e6nank1ocp6xzzubzhw2f1qyl7cek1tto3h0ztqqj5ypzh8zpch5aiqksxng55n2njod.jpg?size=medium"
//     }
// ]

const empty: ICourse[] = []

function delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function getCourses(): Promise<ICourse[]> {
    await delay(1000);
    return empty;
}