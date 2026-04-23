// data.js

const videoData = [
    {
        id: 1,
        title: "变焦放大：如何运用焦距变化讲故事",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
        author: "摄影大师课",
        views: "10.5万",
        date: "2天前",
        url: "./videos/变焦放大.mp4",
        duration: "04:20",
        desc: "变焦放大是一种强有力的视觉语言，通过改变焦距，我们可以引导观众的视线，强调画面中的特定元素。"
    },
    {
        id: 2,
        title: "俯拍全景：上帝视角的震撼",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
        author: "风光摄影",
        views: "8.2万",
        date: "3天前",
        url: "./videos/俯拍全景.mp4",
        duration: "03:15",
        desc: "俯拍全景能够展示宏大的场景和空间关系，常用于展示城市风貌或自然景观。"
    },
    {
        id: 3,
        title: "跟随拍摄：身临其境的动感",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
        author: "运动影像",
        views: "12.1万",
        date: "5天前",
        url: "./videos/跟随拍摄.mp4",
        duration: "05:40",
        desc: "跟随拍摄能让观众产生强烈的代入感，仿佛置身于主角身边，共同经历故事。"
    },
    {
        id: 4,
        title: "固定镜头：静观其变的艺术",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=4",
        author: "电影美学",
        views: "5.6万",
        date: "1周前",
        url: "./videos/固定镜头.mp4",
        duration: "06:10",
        desc: "固定镜头看似简单，实则考验构图和场面调度，是考验导演功底的试金石。"
    },
    {
        id: 5,
        title: "缓慢推进：情绪的层层递进",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=5",
        author: "视听语言",
        views: "9.8万",
        date: "1周前",
        url: "./videos/缓慢推进.mp4",
        duration: "04:55",
        desc: "缓慢推进镜头常用于揭示人物内心世界，或营造紧张、悬疑的氛围。"
    },
    {
        id: 6,
        title: "视频节点2：剪辑节奏的把控",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=6",
        author: "后期剪辑",
        views: "15.3万",
        date: "2周前",
        url: "./videos/视频节点2.mp4",
        duration: "08:30",
        desc: "剪辑不仅仅是拼接，更是节奏的艺术。好的剪辑能让视频呼吸。"
    },
    {
        id: 7,
        title: "旋转镜头：打破常规的视觉冲击",
        cover: "https://s1.aigei.com/src/img/jpg/e3/e36e1f77cb334d6ba2fa96aa3900a8ab.jpg?imageMogr2/auto-orient/thumbnail/!282x282r/gravity/Center/crop/282x282/quality/85/%7CimageView2/2/w/282&e=2051020800&token=P7S2Xpzfz11vAkASLTkfHN7Fw-oOZBecqeJaxypL:45XViw1vjgrpcw8MFICvDWxmIJw=",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=7",
        author: "创意摄影",
        views: "7.4万",
        date: "2周前",
        url: "./videos/旋转镜头.mp4",
        duration: "02:45",
        desc: "旋转镜头能制造眩晕感或梦幻感，是一种极具风格化的拍摄手法。"
    }
];