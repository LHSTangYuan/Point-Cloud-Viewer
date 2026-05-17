import { useState } from 'react'
import { Popup, Slider, Button, Space } from 'antd-mobile'
import { FiSettings, FiRotateCcw, FiUpload } from 'react-icons/fi'

export default function ControlPanel({
  pointSize,
  onPointSizeChange,
  onReset,
  onNewFile,
  pointCount,
  fileSize
}) {
  const [visible, setVisible] = useState(false)

  return (
    <>
      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 100
        }}
      >
        <button
          onClick={() => setVisible(true)}
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'rgba(76, 175, 80, 0.9)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(69, 160, 73, 0.9)'
            e.target.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(76, 175, 80, 0.9)'
            e.target.style.transform = 'scale(1)'
          }}
        >
          <FiSettings size={24} />
        </button>

        <button
          onClick={onReset}
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'rgba(33, 150, 243, 0.9)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(25, 118, 210, 0.9)'
            e.target.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(33, 150, 243, 0.9)'
            e.target.style.transform = 'scale(1)'
          }}
        >
          <FiRotateCcw size={24} />
        </button>

        <button
          onClick={onNewFile}
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'rgba(255, 152, 0, 0.9)',
            border: 'none',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = 'rgba(245, 124, 0, 0.9)'
            e.target.style.transform = 'scale(1.1)'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'rgba(255, 152, 0, 0.9)'
            e.target.style.transform = 'scale(1)'
          }}
        >
          <FiUpload size={24} />
        </button>
      </div>

      <Popup
        visible={visible}
        onMaskClick={() => setVisible(false)}
        position="bottom"
        bodyStyle={{
          borderTopLeftRadius: '16px',
          borderTopRightRadius: '16px',
          minHeight: '40vh',
          background: '#2a2a2a',
          color: 'white',
          padding: '20px'
        }}
      >
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '18px' }}>控制面板</h3>
        </div>

        <div style={{ marginBottom: '30px' }}>
          <div style={{ marginBottom: '10px', color: '#aaa' }}>
            点大小: {pointSize.toFixed(3)}
          </div>
          <Slider
            value={pointSize}
            onChange={onPointSizeChange}
            min={0.001}
            max={0.2}
            step={0.001}
            style={{
              '--fill-color': '#4CAF50'
            }}
          />
        </div>

        {pointCount && (
          <div style={{ marginBottom: '20px', color: '#aaa', fontSize: '14px' }}>
            <div>点数量: {pointCount.toLocaleString()}</div>
            {fileSize && <div>文件大小: {fileSize}</div>}
          </div>
        )}

        <Button
          block
          color="primary"
          onClick={() => setVisible(false)}
          style={{ marginTop: '20px' }}
        >
          关闭
        </Button>
      </Popup>
    </>
  )
}
