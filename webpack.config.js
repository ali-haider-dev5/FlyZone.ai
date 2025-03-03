module.exports = {
  devServer: {
    proxy: {
      "/api": {
        target: "http://10.229.222.15:8000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
};
