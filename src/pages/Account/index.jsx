import useTitle from '@/hooks/useTitle'
import {
    useState
} from 'react';
import {
    Image,
    Cell,
    CellGroup,
    ActionSheet,
    Popup,
    Loading,
    Button,
    Field,
    Toast,
    Dialog
} from 'react-vant'
import {
    ServiceO,
    FriendsO,
    StarO,
    SettingO,
    UserCircleO,
    AddO,
    CartO,
    ChatO,
    FireO,
    LikeO,
    Search,
    HomeO,
    UserO
} from '@react-vant/icons'
import styles from './account.module.css';
import {
    generateAvatar
} from '@/llm'

const Account = () => {
    const gridData = [
        { icon: <AddO />, text: '添加' },
        { icon: <CartO />, text: '购物车' },
        { icon: <ChatO />, text: '聊天' },
        { icon: <FireO />, text: '热门' },
        { icon: <LikeO />, text: '喜欢' },
        { icon: <StarO />, text: '收藏' },
        { icon: <Search />, text: '搜索' },
        { icon: <HomeO />, text: '首页' },
        { icon: <UserO />, text: '我的' }
      ];
    const [userInfo, setUserInfo] = useState({
        nickname: '奶龙',
        level: '5级',
        slogan: '保持热爱，奔赴山海。',
        avatar: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg'
    })
    useTitle("我的")
    const [showActionSheet, setShowActionSheet] = useState(false);
    const [showAvatarDialog, setShowAvatarDialog] = useState(false);
    const [avatarDescription, setAvatarDescription] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [showPreview, setShowPreview] = useState(false);
    const [previewAvatar, setPreviewAvatar] = useState('');
    // 预设的头像描述选项
    const avatarPresets = [
        '可爱的卡通风格',
        '简约现代风格',
        '科技未来风格',
        '文艺清新风格',
        '商务专业风格',
        '二次元动漫风格',
        '复古怀旧风格',
        '自然清新风格'
    ];

    const handleAction = async (e) => {
        console.log(e)
        setShowActionSheet(false);
        
        if (e.type === 1) {
            // AI 生成头像 - 显示输入对话框
            setShowAvatarDialog(true);
        } else if (e.type === 2) {
            // 图片上传
            Toast.info('图片上传功能开发中...');
        }
    }

    // 生成头像
    const handleGenerateAvatar = async () => {
        if (!avatarDescription.trim()) {
            Toast.fail('请输入头像描述');
            return;
        }

        setIsGenerating(true);
        
        try {
            const result = await generateAvatar(avatarDescription);
            
            if (result.code === 0 && result.data) {
                setPreviewAvatar(result.data.avatar);
                setShowPreview(true);
                Toast.success('头像生成成功！');
            } else {
                Toast.fail('头像生成失败，请重试');
            }
        } catch (error) {
            console.error('生成头像错误:', error);
            Toast.fail('头像生成失败，请重试');
        } finally {
            setIsGenerating(false);
        }
    }

    // 确认使用生成的头像
    const handleConfirmAvatar = () => {
        setUserInfo(prev => ({
            ...prev,
            avatar: previewAvatar
        }));
        setShowPreview(false);
        setShowAvatarDialog(false);
        setAvatarDescription('');
        Toast.success('头像已更新！');
    }

    // 取消生成
    const handleCancelGenerate = () => {
        setShowAvatarDialog(false);
        setAvatarDescription('');
        setPreviewAvatar('');
        setShowPreview(false);
    }
    const actions = [
        {
            name: 'AI生成头像',
            color: '#123123',
            type: 1
        },
        {
            name: '上传头像',
            color: '#123123',
            type: 2
        }
    ]
    return (
        <div className={styles.container}>
            <div className={styles.user}>
                <Image
                    round
                    width="64px"
                    height="64px"
                    src={userInfo.avatar}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setShowActionSheet(true)}
                />
                <div className="ml4">
                    <div className={styles.nickname}>昵称：{userInfo.nickname}</div>
                    <div className={styles.level}>等级：{userInfo.level}</div>
                    <div className={styles.slogan}>签名：{userInfo.slogan}</div>
                </div>
            </div>
            <div className="mt3">
                <CellGroup inset>
                    <Cell title="服务" icon={<ServiceO />} isLink />
                </CellGroup>
                <CellGroup inset className="mt2">
                    <Cell title="收藏" icon={<StarO />} isLink />
                    <Cell title="朋友圈" icon={<FriendsO />} isLink />
                </CellGroup>

                <CellGroup inset className="mt2">
                    <Cell title="设置" icon={<SettingO />} isLink />
                </CellGroup>
            </div>
            <ActionSheet
                visible={showActionSheet}
                actions={actions}
                cancelText='取消'
                onCancel={() => setShowActionSheet(false)}
                onSelect={(e) => handleAction(e)}
            >

            </ActionSheet>

            {/* AI生成头像对话框 */}
            <Popup
                visible={showAvatarDialog}
                position="center"
                round
                closeable
                onClose={handleCancelGenerate}
                style={{ padding: '20px', width: '90%', maxWidth: '400px' }}
            >
                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ marginBottom: '16px', color: '#333' }}>AI生成头像</h3>
                    
                    {!showPreview ? (
                        <>
                            <Field
                                value={avatarDescription}
                                onChange={setAvatarDescription}
                                placeholder="描述您想要的头像风格，如：可爱的卡通风格"
                                label="头像描述"
                                rows={3}
                                type="textarea"
                                maxlength={100}
                                showWordLimit
                                style={{ marginBottom: '16px' }}
                            />
                            
                            <div style={{ marginBottom: '20px' }}>
                                <p style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>快速选择风格：</p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {avatarPresets.map((preset, index) => (
                                        <Button
                                            key={index}
                                            size="small"
                                            type={avatarDescription === preset ? 'primary' : 'default'}
                                            onClick={() => setAvatarDescription(preset)}
                                            style={{ fontSize: '12px' }}
                                        >
                                            {preset}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <Button
                                    block
                                    type="default"
                                    onClick={handleCancelGenerate}
                                >
                                    取消
                                </Button>
                                <Button
                                    block
                                    type="primary"
                                    onClick={handleGenerateAvatar}
                                    loading={isGenerating}
                                    disabled={!avatarDescription.trim()}
                                >
                                    {isGenerating ? '生成中...' : '生成头像'}
                                </Button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div style={{ marginBottom: '16px' }}>
                                <p style={{ fontSize: '14px', color: '#666', marginBottom: '12px' }}>生成的头像预览：</p>
                                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                                    <Image
                                        src={previewAvatar}
                                        width="120px"
                                        height="120px"
                                        round
                                        fit="cover"
                                        style={{ border: '3px solid #007bff' }}
                                    />
                                </div>
                                <p style={{ fontSize: '12px', color: '#999' }}>
                                    风格：{avatarDescription}
                                </p>
                            </div>
                            
                            <div style={{ display: 'flex', gap: '12px' }}>
                                <Button
                                    block
                                    type="default"
                                    onClick={() => setShowPreview(false)}
                                >
                                    重新生成
                                </Button>
                                <Button
                                    block
                                    type="primary"
                                    onClick={handleConfirmAvatar}
                                >
                                    使用这个头像
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            </Popup>

            <div className={styles.gridContainer}>
                {
                    gridData.map((item,index)=>(
                        <div className={styles.gridItem} key={index}>
                            <div className={styles.icon}>{item.icon} </div>
                            <div className={styles.text}>{item.text}</div>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default Account