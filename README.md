# Point Cloud Viewer

<div align="center">

**A lightweight, web-based 3D point cloud visualization tool**

[English](#english) | [中文](#中文)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://reactjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.184-green.svg)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-purple.svg)](https://vitejs.dev/)

</div>

---

## English

### 📖 Overview

A modern, client-side point cloud viewer that enables direct loading and visualization of 3D point cloud data in web browsers. No installation required, works seamlessly on desktop and mobile devices, with all data processed locally for privacy protection.

### ✨ Features

- 📁 **Multi-Format Support** - PLY, PCD, and XYZ formats
- 🎨 **Smart Coloring** - Height-based gradient and RGB true color
- 🖱️ **Smooth Interactions** - Rotate, zoom, and pan with mouse or touch
- 📱 **Cross-Platform** - Desktop, tablet, and mobile compatible
- 🔒 **Privacy First** - All processing done locally, no data upload
- ⚡ **Optimized Performance** - Fast loading and smooth rendering

### 🚀 Quick Start

#### Prerequisites

- Node.js 16+ 
- npm or yarn

#### Installation

```bash
# Clone the repository
git clone https://github.com/LHSTangYuan/point-cloud-viewer.git

# Navigate to project directory
cd point-cloud-viewer

# Install dependencies
npm install

# Start development server
npm run dev
```

Open your browser and visit `http://localhost:5173`

#### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### 📖 Usage

1. **Upload File**
   - Click "Choose File" button or drag & drop a point cloud file
   - Supported formats: `.ply`, `.pcd`, `.xyz`

2. **View Point Cloud**
   - **Desktop**: Left-click to rotate, scroll to zoom, right-click to pan
   - **Mobile**: Single-finger swipe to rotate, pinch to zoom, two-finger drag to pan

3. **Adjust Settings**
   - Click the settings button (bottom-right) to adjust point size
   - View point cloud information (point count, file size)

4. **Reset View**
   - Click the reset button to restore initial camera position

5. **Load New File**
   - Click the upload button to load a different point cloud file


### 🛠️ Tech Stack

- **[React 18](https://reactjs.org/)** - UI framework
- **[Vite](https://vitejs.dev/)** - Build tool and dev server
- **[Three.js](https://threejs.org/)** - 3D rendering engine
- **[@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)** - React renderer for Three.js
- **[@react-three/drei](https://github.com/pmndrs/drei)** - Useful helpers for react-three-fiber
- **[Ant Design Mobile](https://mobile.ant.design/)** - Mobile UI components

### 📁 Project Structure

```
point-cloud-viewer/
├── src/
│   ├── components/              # React components
│   │   ├── PointCloudViewer.jsx    # 3D rendering component
│   │   ├── FileUploader.jsx        # File upload component
│   │   ├── ControlPanel.jsx        # Control panel UI
│   │   └── LoadingScreen.jsx       # Loading screen
│   ├── utils/                   # Utility functions
│   │   ├── pointCloudLoader.js     # Point cloud file parser
│   │   └── colorSchemes.js         # Color scheme utilities
│   ├── App.jsx                  # Main application
│   ├── App.css                  # Application styles
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
└── vite.config.js              # Vite configuration
```

### 🌐 Deployment

#### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/LHSTangYuan/point-cloud-viewer)

```bash
npm install -g vercel
vercel
```

#### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

#### GitHub Pages

1. Update `vite.config.js` with your repository base path
2. Build: `npm run build`
3. Deploy the `dist` folder to GitHub Pages

### 📝 Supported File Formats

| Format | Description | Features |
|--------|-------------|----------|
| **PLY** | Polygon File Format | ASCII & Binary support, common in 3D scanning |
| **PCD** | Point Cloud Data | PCL library standard format |
| **XYZ** | Simple text format | Format: `x y z [r g b]`, one point per line |

### ⚙️ Performance

| File Size | Point Count | Load Time | Recommendation |
|-----------|-------------|-----------|----------------|
| < 1MB | < 100K | < 1s | Optimal |
| 1-10MB | 100K-1M | < 5s | Good |
| 10-50MB | 1M-5M | < 15s | Acceptable |
| > 50MB | > 5M | Variable | Consider downsampling |

### 🔧 Development

#### Adding New Point Cloud Formats

Add a new loader function in `src/utils/pointCloudLoader.js`:

```javascript
async function loadNewFormat(file) {
  return new Promise((resolve, reject) => {
    // Implement your loading logic
    const geometry = parseFile(file);
    const pointCloudData = extractPointCloudData(geometry);
    resolve(pointCloudData);
  });
}
```

#### Custom Color Schemes

Add new coloring functions in `src/utils/colorSchemes.js`:

```javascript
export function applyCustomColors(positions, colors) {
  // Implement your coloring logic
}
```

### 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

### 🙏 Acknowledgments

- [Three.js](https://threejs.org/) for the amazing 3D library
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) for React integration
- [Ant Design Mobile](https://mobile.ant.design/) for UI components

### 📧 Contact

If you have any questions or suggestions, please open an issue.

---

## 中文

### 📖 项目简介

一款现代化的纯前端点云查看器，支持在网页浏览器中直接加载和可视化 3D 点云数据。无需安装任何软件，可在桌面和移动设备上无缝运行，所有数据在本地处理以保护隐私。

### ✨ 功能特性

- 📁 **多格式支持** - 支持 PLY、PCD、XYZ 格式
- 🎨 **智能着色** - 按高度渐变着色和 RGB 真彩色
- 🖱️ **流畅交互** - 支持鼠标和触摸的旋转、缩放、平移
- 📱 **跨平台** - 兼容桌面、平板和移动设备
- 🔒 **隐私优先** - 所有处理在本地完成，不上传数据
- ⚡ **性能优化** - 快速加载和流畅渲染

### 🚀 快速开始

#### 环境要求

- Node.js 16+ 
- npm 或 yarn

#### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/LHSTangYuan/point-cloud-viewer.git

# 进入项目目录
cd point-cloud-viewer

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

在浏览器中打开 `http://localhost:5173`

#### 构建生产版本

```bash
npm run build
```

构建文件将输出到 `dist` 目录。

### 📖 使用说明

1. **上传文件**
   - 点击"选择文件"按钮或拖拽点云文件到页面
   - 支持格式：`.ply`、`.pcd`、`.xyz`

2. **查看点云**
   - **桌面端**：左键拖动旋转，滚轮缩放，右键拖动平移
   - **移动端**：单指滑动旋转，双指捏合缩放，双指拖动平移

3. **调整设置**
   - 点击右下角设置按钮调整点大小
   - 查看点云信息（点数量、文件大小）

4. **重置视角**
   - 点击重置按钮恢复初始相机位置

5. **加载新文件**
   - 点击上传按钮加载不同的点云文件

### 🛠️ 技术栈

- **[React 18](https://reactjs.org/)** - UI 框架
- **[Vite](https://vitejs.dev/)** - 构建工具和开发服务器
- **[Three.js](https://threejs.org/)** - 3D 渲染引擎
- **[@react-three/fiber](https://docs.pmnd.rs/react-three-fiber)** - Three.js 的 React 渲染器
- **[@react-three/drei](https://github.com/pmndrs/drei)** - react-three-fiber 实用工具
- **[Ant Design Mobile](https://mobile.ant.design/)** - 移动端 UI 组件

### 📁 项目结构

```
point-cloud-viewer/
├── src/
│   ├── components/              # React 组件
│   │   ├── PointCloudViewer.jsx    # 3D 渲染组件
│   │   ├── FileUploader.jsx        # 文件上传组件
│   │   ├── ControlPanel.jsx        # 控制面板
│   │   └── LoadingScreen.jsx       # 加载界面
│   ├── utils/                   # 工具函数
│   │   ├── pointCloudLoader.js     # 点云文件解析器
│   │   └── colorSchemes.js         # 着色方案工具
│   ├── App.jsx                  # 主应用
│   ├── App.css                  # 应用样式
│   ├── main.jsx                 # 入口文件
│   └── index.css                # 全局样式
├── public/                      # 静态资源
├── index.html                   # HTML 模板
├── package.json                 # 依赖和脚本
└── vite.config.js              # Vite 配置
```

### 🌐 部署

#### Vercel（推荐）

[![使用 Vercel 部署](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/point-cloud-viewer)

```bash
npm install -g vercel
vercel
```

#### Netlify

1. 构建项目：`npm run build`
2. 将 `dist` 文件夹部署到 Netlify

#### GitHub Pages

1. 在 `vite.config.js` 中更新仓库的 base 路径
2. 构建：`npm run build`
3. 将 `dist` 文件夹部署到 GitHub Pages

### 📝 支持的文件格式

| 格式 | 说明 | 特性 |
|------|------|------|
| **PLY** | 多边形文件格式 | 支持 ASCII 和 Binary，常用于 3D 扫描 |
| **PCD** | 点云数据格式 | PCL 库标准格式 |
| **XYZ** | 简单文本格式 | 格式：`x y z [r g b]`，每行一个点 |

### ⚙️ 性能参考

| 文件大小 | 点数量 | 加载时间 | 建议 |
|---------|--------|---------|------|
| < 1MB | < 10万 | < 1秒 | 最佳 |
| 1-10MB | 10万-100万 | < 5秒 | 良好 |
| 10-50MB | 100万-500万 | < 15秒 | 可接受 |
| > 50MB | > 500万 | 不定 | 建议降采样 |

### 🔧 开发指南

#### 添加新的点云格式

在 `src/utils/pointCloudLoader.js` 中添加新的加载函数：

```javascript
async function loadNewFormat(file) {
  return new Promise((resolve, reject) => {
    // 实现你的加载逻辑
    const geometry = parseFile(file);
    const pointCloudData = extractPointCloudData(geometry);
    resolve(pointCloudData);
  });
}
```

#### 自定义着色方案

在 `src/utils/colorSchemes.js` 中添加新的着色函数：

```javascript
export function applyCustomColors(positions, colors) {
  // 实现你的着色逻辑
}
```

### 🤝 贡献

欢迎贡献！请随时提交 Pull Request。

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

### 🙏 致谢

- [Three.js](https://threejs.org/) 提供强大的 3D 库
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) 提供 React 集成
- [Ant Design Mobile](https://mobile.ant.design/) 提供 UI 组件

### 📧 联系方式

如有任何问题或建议，请提交 Issue。
