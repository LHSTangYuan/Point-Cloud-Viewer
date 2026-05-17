import { useState, useRef } from 'react'
import './App.css'
import PointCloudViewer from './components/PointCloudViewer'
import FileUploader from './components/FileUploader'
import LoadingScreen from './components/LoadingScreen'
import ControlPanel from './components/ControlPanel'
import { loadPointCloud, getFileSizeString } from './utils/pointCloudLoader'
import { Toast } from 'antd-mobile'

function App() {
  const [pointCloudData, setPointCloudData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [pointSize, setPointSize] = useState(0.05)
  const [fileInfo, setFileInfo] = useState(null)
  const viewerKeyRef = useRef(0)

  const handleFileSelect = async (file) => {
    setLoading(true)

    try {
      const data = await loadPointCloud(file)
      setPointCloudData(data)
      setFileInfo({
        name: file.name,
        size: getFileSizeString(file.size),
        count: data.count
      })
      Toast.show({
        icon: 'success',
        content: '点云加载成功！'
      })
    } catch (error) {
      console.error('加载失败:', error)
      Toast.show({
        icon: 'fail',
        content: error.message || '加载失败，请检查文件格式'
      })
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    viewerKeyRef.current += 1
    Toast.show({
      content: '视角已重置'
    })
  }

  const handleNewFile = () => {
    setPointCloudData(null)
    setFileInfo(null)
    setPointSize(0.05)
  }

  return (
    <div className="app">
      <div className="canvas-container">
        {!pointCloudData ? (
          <FileUploader onFileSelect={handleFileSelect} loading={loading} />
        ) : (
          <>
            <PointCloudViewer
              key={viewerKeyRef.current}
              pointCloudData={pointCloudData}
              pointSize={pointSize}
              colorScheme="height"
              backgroundColor="#1a1a1a"
            />
            <ControlPanel
              pointSize={pointSize}
              onPointSizeChange={setPointSize}
              onReset={handleReset}
              onNewFile={handleNewFile}
              pointCount={fileInfo?.count}
              fileSize={fileInfo?.size}
            />
          </>
        )}

        {loading && <LoadingScreen message="正在加载点云..." />}
      </div>
    </div>
  )
}

export default App
