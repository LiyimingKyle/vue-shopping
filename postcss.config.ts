module.exports = {
  plugins: {
    autoprefixer: {},
    'postcss-px-to-viewport': {
      viewportWidth: 375, // 设计稿的宽度
      unitPrecision: 5,   // 转换后的精度
      viewportUnit: 'vw', // 使用 vw 单位
      selectorBlackList: ['.ignore', '.hairlines'], // 忽略的选择器
      minPixelValue: 1,   // 最小转换数值
      mediaQuery: false,  // 是否转换媒体查询中的 px
    }
  }
}
