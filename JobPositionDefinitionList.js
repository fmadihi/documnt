import { useState, useEffect, useRef, useContext } from 'react'
import { theme } from './theme'
import { ThemeProvider, Pagination } from '@mui/material'
import BASE_URL from '../login/api/baseUrl'
import CustomButton from './assets/ButtonTree'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons'
import { faFolderClosed } from '@fortawesome/free-solid-svg-icons'
import { faFileCirclePlus } from '@fortawesome/free-solid-svg-icons'
import SelectActionCard from './assets/CardTree'
import * as React from 'react'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import { useMediaQuery } from '@mui/material'
import './assets/css/style.css'
import './assets/css/toast.css'
import { Toast } from 'primereact/toast'
import 'primereact/resources/themes/saga-green/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import { useLocation } from 'react-router-dom'
import { TabsContext } from '../../context/TabsContext'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import PropTypes from 'prop-types'
import DetailsJobPositionDefinitionList from './details/DetailsJobPositionDefinitionList'
import DetailsDepartmentDefinitionList from './details/DetailsDepartmentDefinitionList'
import { AsyncPaginate } from 'react-select-async-paginate'
import { Box } from '@mui/material'

// const CI = sessionStorage.getItem("companyId");
// const UN = sessionStorage.getItem("userNamePWA");
// const userName = localStorage.getItem("name");

function CustomTabPanel (props) {
  const { children, value, index, ...other } = props

  return (
    <div
      role='tabpanel'
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      style={{ display: value === index ? 'block' : 'none' }}
      {...other}
    >
      <Box sx={{ p: 3 }}>{children}</Box>
    </div>
  )
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
}

function a11yProps (index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  }
}
const JobPositionDefinitionList = () => {
  const [loading, setLoading] = useState()
  const [text, setText] = useState('')
  const [textJob, setTextJob] = useState('')
  const [openAlert, setOpenAlert] = useState(false)
  const [openAlertSecondTab, setOpenAlertSecondTab] = useState(false)
  const [cardItem, setCardItem] = useState({})
  const [cardItemSecondTab, setCardItemSecondTab] = useState({})
  const [selectedCard, setSelectedCard] = useState(0)
  const [selectedCardSecondTab, setSelectedCardSecondTab] = useState(0)
  const [cards, setCards] = useState([])
  const [cardsSecondTab, setCardsSecondTab] = useState([])
  const [cardPwaTrainerId, setCardPwaTrainerId] = useState([])
  const [PageNum, setPageNum] = useState(1)
  const [PageSize, setPageSize] = useState(12)
  const [parentDepart, setParentDepart] = useState()
  const [expandedCards, setExpandedCards] = React.useState({})
  const [expandedCardsSecondTab, setExpandedCardsSecondTab] = React.useState({})
  const [value, setValue] = React.useState(0)
  const [selectedCompanyId, setSelectedCompanyId] = React.useState(null)
  const [selectedIdJob, setSelectedIdJob] = React.useState(-1)
  const [selectedIdDepartment, setSelectedIdDepartment] = React.useState(-1)
  const [selectedCompanyIdDepartment, setSelectedCompanyIdDepartment] =
    React.useState(null)
  const [
    parentJobPositionDefinitionMasterId,
    setParentJobPositionDefinitionMasterId
  ] = React.useState(null)
  const [text02, setText02] = useState('')
  const [text01, setText01] = useState('')
  const [department, setDepartment] = useState({})
  const [jobSearch, setJobSearch] = useState({})
  const [filterTestNum, setFilterTestNum] = useState([])
  const [filterTestNum01, setFilterTestNum01] = useState([])
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [showTooltipDep, setShowTooltipDep] = useState(false)
  const [showTooltipJob, setShowTooltipJob] = useState(false)
  const companiesName = [
    { id: 1, name: 'آریا ترانسفو شرق' },
    { id: 2, name: 'آریا ترانسفو قدرت' },
    { id: 3, name: 'خدمات پس از فروش آریا ترانسفو' },
    { id: 4, name: 'ترانسفورماتور کوره آریا' },
    { id: 5, name: 'بازرگانی آریا ترانسفو' },
    { id: 6, name: 'خدماتی بازرگانی تجارت همیار ایرانیان' },
    { id: 7, name: 'فناوری اطلاعات آریا ترانسفو' }
  ]
  const [userClickTree, setUserClickTree] = useState([])
  const [userClickTreeSecondTab, setUserClickTreeSecondTab] = useState([])
  const [searchClickTree, setSearchClickTree] = useState([])
  const [searchClickTreeSecondTab, setSearchClickTreeSecondTab] = useState([])
  const [searchCompany, setSearchCompany] = useState()
  const [searchCompanyJob, setSearchCompanyJob] = useState()
  const handleChangeTab = (event, newValue) => {
    setValue(newValue)
  }
  const companySelecRef = useRef()
  const companySelecSecondTabRef = useRef()
  // const [parentPwaJobPositionId, setParentPwaJobPositionId] = useState(0)
  var parentPwaJobPositionId = 0
  // const [skipNextFetch, setSkipNextFetch] = useState(false);
  let skipNextFetch = false
  const location = useLocation()
  const message = location.state?.message
  const reLoadPage = location.state?.reLoadPage
  let topColumn = [1]
  const { tabs = [], setTabs = () => {} } = useContext(TabsContext) || {}
  //mobile size
  const isMobile = useMediaQuery('(max-width:768px)')
  const isTablet = useMediaQuery('(min-width:769px) and (max-width:992px)')

  const [expandedCompanyId, setExpandedCompanyId] = React.useState(null)
  const [expandedCompanyIdSecondTab, setExpandedCompanyIdSecondTab] =
    React.useState(null)
  // تعیین تعداد آیتم‌هایی که نمایش داده میشن
  let itemsToShow

  if (isMobile) {
    itemsToShow = 1
  } else if (isTablet) {
    itemsToShow = 3
  } else {
    itemsToShow = 4
  }
  // const visibleItems = topColumn.slice(0, itemsToShow)
  // const visibleItemsSecondTab = topColumn.slice(0, itemsToShow)

  //show toast
  /**
   * برای نمایش پیعام از این تابع استفاده میشود
   *@param {severityValue, summaryValue, detailValue}
   * severityValue: نوع پیغام
   * summaryValue: متن پیغام
   * detailValue : متن دقیقتر  جزئیات
   */
  const myToast01 = useRef(null)

  const showToast = async (severityValue, summaryValue, detailValue) => {
    myToast01.current.show({
      severity: severityValue,
      summary: summaryValue,
      detail: detailValue,
      life: 2500
    })
  }
  useEffect(() => {
    if (location.state?.message) {
      if (message) {
        showToast('success', message)
        // getFunc(text, PageNum, PageSize)
      }
      if (reLoadPage) {
        // getFunc(parentPwaJobPositionId, text, PageNum, PageSize)
      }
    }
  }, [location.state])
  var fromEdit = false
  var fromEditSecondTab = false
  //click on card show tree first Tab
  const handleCompanyClick = async companyId => {
    if (!fromEdit) {
      if (expandedCompanyId === companyId) {
        setExpandedCompanyId(null)
        return
      }
    }
    setExpandedCompanyId(companyId)

    const result = await getChildrenFromServer(
      companyId,
      null,
      text,
      PageNum,
      PageSize
    )

    if (Array.isArray(result)) {
      setCards(result) // 👈 داده‌های سطح 0 (پست‌های سازمانی اصلی)
    }
  }

  const handleCardClick = async card => {
    const id = card
      ? card.PwaJobPositionDefinitionMasterId
      : parentJobPositionDefinitionMasterId

    if (expandedCards[id]) {
      // اگر قبلا باز بوده، حالا می‌بندیم
      setExpandedCards(prev => {
        const copy = { ...prev }
        delete copy[id] // حذف فرزندان از state یعنی بسته شدن کارت
        return copy
      })
    } else {
      // اگر بسته بوده، فرزندان رو بارگذاری و باز می‌کنیم
      const children = await getChildrenFromServer(
        expandedCompanyId,
        id,
        text,
        PageNum,
        PageSize
      )
      setExpandedCards(prev => ({
        ...prev,
        [id]: children
      }))
    }
    setSelectedCard(id)
    if (!userClickTree.includes(id)) {
      setUserClickTree(prev => [...prev, id])
    }
  }
  const renderTree = (nodes, level = 0) => {
    return nodes.map(card => {
      return (
        <SelectActionCard
          key={card.PwaJobPositionDefinitionMasterId}
          title={card.JobPositionName}
          code={card.JobPositionDefinitionCode}
          index={card.PwaJobPositionDefinitionMasterId}
          selectedCard={selectedCard}
          setSelectedCard={setSelectedCard}
          IsInternal={card.Deleteable}
          onCardClick={() => handleCardClick(card)}
          // onCardClick={card.HasChild ? () => handleCardClick(card) : undefined}
          onEditClick={() => handleOpenEditDialog(card)}
          onDeleteClick={() => {
            handleDeleteItem(card)
            setCardItem(card)
          }}
          level={level}
          hasChild={card.HasChild}
          expandedCards={expandedCards}
        >
          {/* اگر فرزندی برای این کارت وجود دارد */}
          {/* {card.children && renderTree(card.children)} */}
          {expandedCards[card.PwaJobPositionDefinitionMasterId] &&
            renderTree(expandedCards[card.PwaJobPositionDefinitionMasterId])}
        </SelectActionCard>
      )
    })
  }
  async function getChildrenFromServer (
    companyId,
    parentPwaJobPositionId,
    text,
    PageNum,
    PageSize
  ) {
    try {
      // setLoading(true)
      const response = await fetch(
        `${BASE_URL}/GetPWA_Training_JobPositionDefinitionList?companyID=${companyId}&ParentPwaJobPositionId=${parentPwaJobPositionId}&searchName=${text}&pageNumber=${PageNum}&pageSize=${PageSize}`
      )

      // setLoading(false)

      if (!response.ok) {
        // showToast('info', 'نتیجه‌ای یافت نشد.')
        return []
      }

      const data = await response.json()
      if (!Array.isArray(data) || data.length === 0) {
        // showToast('info', 'نتیجه‌ای یافت نشد.')
        return []
      }

      return data
    } catch (error) {
      // setLoading(false)
      showToast('error', 'مشکلی پیش آمد. با پشتیبانی تماس بگیرید.')
      return []
    }
  }
  const half = Math.ceil(cards.length / 2)
  const cardsFirst = cards.slice(0, half)
  const cardsSecond = cards.slice(half)

  const forceRefreshCard = async id => {
    const children = await getChildrenFromServer(
      expandedCompanyId,
      id,
      text,
      PageNum,
      PageSize
    )

    if (children) {
      setExpandedCards(prev => ({
        ...prev,
        [id]: children
      }))
    }
  }

  const findCardById = (id, nodes) => {
    for (const node of nodes) {
      if (node.PwaJobPositionDefinitionMasterId === id) return node
      const children = expandedCards[node.PwaJobPositionDefinitionMasterId]
      if (children) {
        const found = findCardById(id, children)
        if (found) return found
      }
    }
    return null
  }
  const refreshBranch = async () => {
    for (const id of userClickTree) {
      const card = findCardById(id, cards)
      if (card?.HasChild) {
        await forceRefreshCard(id)
        if (card.ParentJobPositionDefinitionMasterId === 0) {
          fromEdit = true
          handleCompanyClick(expandedCompanyId)
        }
      } else if (card?.ParentJobPositionDefinitionMasterId) {
        await forceRefreshCard(card.ParentJobPositionDefinitionMasterId)
      } else {
        // handleCompanyClick()
        const result = await getChildrenFromServer(
          companySelecRef.current,
          null,
          text,
          PageNum,
          PageSize
        )
        if (Array.isArray(result)) {
          setCards(result) // 👈 داده‌های سطح 0 (پست‌های سازمانی اصلی)
        }
      }
    }
    if (selectedIdJob === 0) {
      // handleCompanyClick(expandedCompanyId)
      const result = await getChildrenFromServer(
        companySelecRef.current,
        null,
        text,
        PageNum,
        PageSize
      )
      if (Array.isArray(result)) {
        setCards(result) // 👈 داده‌های سطح 0 (پست‌های سازمانی اصلی)
      }
    }
    fromEdit = false
    setSelectedIdJob(0)
  }

  // search Job position
  let trainingCodeAbortController01 = useRef(null)

  //reload data when scroll in lookup
  const loadJobSearch = async (inputValue, loadedOptions, { page1 = 0 }) => {
    if (inputValue.length < 3) {
      // اگر کمتر از ۳ کاراکتر هست، هیچ چیزی لود نکن یا یک آرایه خالی برگردون
      return {
        options: [],
        hasMore: false,
        additional: {
          page1: 0
        }
      }
    }
    // setShowTooltipJob(false)

    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_JobPositionListNameForsearchLoockup?searchName=${inputValue}&pageNumber=${
      page1 + 1
    }&pageSize=${pageSize}`

    // لغو درخواست قبلی (در صورت وجود)
    if (trainingCodeAbortController01.current) {
      trainingCodeAbortController01.current.abort()
    }

    // ایجاد کنترلر جدید
    trainingCodeAbortController01.current = new AbortController()
    const { signal } = trainingCodeAbortController01.current

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()
      const options = data.map(item => ({
        value: item.PwaJobPositionDefinitionMasterId,
        // label: item.JobPositionName
        label: `${item.JobPositionDefinitionCode} _ ${item.JobPositionName}`,
        lebel02: item.JobPositionName,
        companyName: item.CompanyName
        // positionCode: item.PositionCode,
        // positionName: item.PositionNote
      }))
      // چون تعداد کل داده رو نداریم، فرض می‌کنیم اگر تعداد داده کمتر از pageSize بود یعنی دیگه داده‌ای نیست
      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page1: page1 + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page1
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page1
        }
      }
    }
  }
  useEffect(() => {
    if (jobSearch && jobSearch.value) {
      setExpandedCards({})
      handleSearchJob(jobSearch.value)
    }
  }, [jobSearch?.value])

  const handleSearchJob = jobSearchValue => {
    setLoading(true)
    fetch(
      `${BASE_URL}/GetPwaJobPositionDefinitionIds?PwaDepartmentHierarchyId=${jobSearchValue}`
    )
      .then(response => response.json())
      .then(data => {
        setSearchClickTree(data)

        setLoading(false)
        setCardItem(data)
      })
      .catch(error => {
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
        // console.error('Error fetching data:', error);
      })
  }

  useEffect(() => {
    if (searchClickTree.length !== 0) {
      setExpandedCards({})
      let preCompanyId = searchCompanyJob
      setSearchCompanyJob(searchClickTree[0].CompanyID)
      if (preCompanyId === searchClickTree[0].CompanyID) {
        searchClickTree.map(elem => {
          handleSearchCardClick(
            elem.PwaJobPositionDefinitionMasterId,
            elem.CompanyID
          )
          // searchForceRefreshCardSecondTab(elem.CompanyID,elem.PwaDepartmentHierarchyId,text,PageNum,PageSize)
        })
      } else {
        handleCompanyClick(searchClickTree[0].CompanyID)
        searchClickTree.map(elem => {
          handleSearchCardClick(
            elem.PwaJobPositionDefinitionMasterId,
            elem.CompanyID
          )
          // searchForceRefreshCardSecondTab(elem.CompanyID,elem.PwaDepartmentHierarchyId,text,PageNum,PageSize)
        })
      }
    }
  }, [searchClickTree])
  const handleSearchCardClick = async (id, idcompany) => {
    if (expandedCards[id]) {
      // اگر قبلا باز بوده، حالا می‌بندیم
      setExpandedCards(prev => {
        const copy = { ...prev }
        delete copy[id] // حذف فرزندان از state یعنی بسته شدن کارت
        return copy
      })
    } else {
      // اگر بسته بوده، فرزندان رو بارگذاری و باز می‌کنیم
      const children = await getChildrenFromServer(
        idcompany,
        id,
        text,
        PageNum,
        PageSize
      )
      setExpandedCards(prev => ({
        ...prev,
        [id]: children
      }))
      // setCards(prev => ({
      //   ...prev,
      //   [id]: children
      // }))
    }
    setSelectedCard(id)
  }
  //click on card show tree second Tab
  const handleCompanyClickSecondTab = async companyId => {
    if (!fromEditSecondTab) {
      if (expandedCompanyIdSecondTab === companyId) {
        setExpandedCompanyIdSecondTab(null)
        return
      }
    }

    setExpandedCompanyIdSecondTab(companyId)

    const result = await getChildrenFromServerSecondTab(
      companyId,
      null,
      text,
      PageNum,
      PageSize
    )

    if (Array.isArray(result)) {
      setCardsSecondTab(result) // 👈 داده‌های سطح 0 (پست‌های سازمانی اصلی)
    }
  }
  const handleCardClickSecondTab = async card => {
    const id = card ? card.PwaDepartmentHierarchyId : parentDepart

    if (expandedCardsSecondTab[id]) {
      // اگر قبلا باز بوده، حالا می‌بندیم
      setExpandedCardsSecondTab(prev => {
        const copy = { ...prev }
        delete copy[id] // حذف فرزندان از state یعنی بسته شدن کارت
        return copy
      })
    } else {
      // اگر بسته بوده، فرزندان رو بارگذاری و باز می‌کنیم
      const children = await getChildrenFromServerSecondTab(
        expandedCompanyIdSecondTab,
        id,
        text,
        PageNum,
        PageSize
      )
      setExpandedCardsSecondTab(prev => ({
        ...prev,
        [id]: children
      }))
    }
    setSelectedCardSecondTab(id)
    if (!userClickTreeSecondTab.includes(id)) {
      setUserClickTreeSecondTab(prev => [...prev, id])
    }
  }
  const handleSearchCardClickSecondTab = async (id, idcompany) => {
    if (expandedCardsSecondTab[id]) {
      // اگر قبلا باز بوده، حالا می‌بندیم
      setExpandedCardsSecondTab(prev => {
        const copy = { ...prev }
        delete copy[id] // حذف فرزندان از state یعنی بسته شدن کارت
        return copy
      })
    } else {
      // اگر بسته بوده، فرزندان رو بارگذاری و باز می‌کنیم
      const children = await getChildrenFromServerSecondTab(
        idcompany,
        id,
        text,
        PageNum,
        PageSize
      )
      setExpandedCardsSecondTab(prev => ({
        ...prev,
        [id]: children
      }))
    }
    // if (!userClickTreeSecondTab.includes(id)) {
    //   setUserClickTreeSecondTab(prev => [...prev, id])
    // }
  }

  const renderTreeSecondTab = (nodesSecondTab, level = 0) => {
    return nodesSecondTab.map(card => {
      return (
        <SelectActionCard
          key={card.PwaDepartmentHierarchyId}
          title={card.DepartmentHierarchyName}
          code={card.DepartmentHierarchyCode}
          index={card.PwaDepartmentHierarchyId}
          selectedCard={selectedCardSecondTab}
          setSelectedCard={setSelectedCardSecondTab}
          IsInternal={card.Deleteable}
          onCardClick={() => handleCardClickSecondTab(card)}
          // onCardClick={card.HasChild ? () => handleCardClickSecondTab(card) : undefined}
          onEditClick={() => handleOpenEditDialogSecondTab(card)}
          onDeleteClick={() => {
            handleDeleteItemSecondTab(card)
            setCardItemSecondTab(card)
          }}
          level={level}
          hasChild={card.HasChild}
          expandedCards={expandedCardsSecondTab}
        >
          {/* اگر فرزندی برای این کارت وجود دارد */}
          {/* {card.children && renderTree(card.children)} */}
          {expandedCardsSecondTab[card.PwaDepartmentHierarchyId] &&
            renderTreeSecondTab(
              expandedCardsSecondTab[card.PwaDepartmentHierarchyId]
            )}
        </SelectActionCard>
      )
    })
  }

  async function getChildrenFromServerSecondTab (
    companyId,
    parentPwaDepartmentHierarchyId,
    text,
    PageNum,
    PageSize
  ) {
    try {
      // setLoading(true)
      const response = await fetch(
        `${BASE_URL}/GetPWA_Training_DepartmentHierarchyList?companyID=${companyId}&ParentPwaDepartmentHierarchyId=${parentPwaDepartmentHierarchyId}&searchName=${text}&pageNumber=${PageNum}&pageSize=${PageSize}`
      )

      // setLoading(false)

      if (!response.ok) {
        // showToast('info', 'نتیجه‌ای یافت نشد.')
        return []
      }

      const data = await response.json()
      if (!Array.isArray(data) || data.length === 0) {
        // showToast('info', 'نتیجه‌ای یافت نشد.')
        return []
      }

      return data
    } catch (error) {
      // setLoading(false)
      showToast('error', 'مشکلی پیش آمد. با پشتیبانی تماس بگیرید.')
      return []
    }
  }
  const halfSecondTab = Math.ceil(cardsSecondTab.length / 2)
  const cardsFirstSecondTab = cardsSecondTab.slice(0, halfSecondTab)
  const cardsSecondSecondTab = cardsSecondTab.slice(halfSecondTab)

  const forceRefreshCardSecondTab = async id => {
    const children = await getChildrenFromServerSecondTab(
      expandedCompanyIdSecondTab,
      id,
      text,
      PageNum,
      PageSize
    )

    if (children) {
      setExpandedCardsSecondTab(prev => ({
        ...prev,
        [id]: children
      }))
    }
  }

  const findCardByIdSecondTab = (id, nodesSecondTab) => {
    for (const node of nodesSecondTab) {
      if (node.PwaDepartmentHierarchyId === id) return node
      const children = expandedCardsSecondTab[node.PwaDepartmentHierarchyId]
      if (children) {
        const found = findCardByIdSecondTab(id, children)
        if (found) return found
      }
    }
    return null
  }

  const refreshBranchSecondTab = async () => {
    for (const id of userClickTreeSecondTab) {
      const card = findCardByIdSecondTab(id, cardsSecondTab)
      if (card?.HasChild) {
        await forceRefreshCardSecondTab(id)
        if (card.ParentDepartmentHierarchyId === 0) {
          fromEditSecondTab = true
          await handleCompanyClickSecondTab(expandedCompanyIdSecondTab)
        }
      } else if (card?.ParentDepartmentHierarchyId) {
        await forceRefreshCardSecondTab(card.ParentDepartmentHierarchyId)
      } else {
        const result = await getChildrenFromServerSecondTab(
          companySelecSecondTabRef.current,
          null,
          text,
          PageNum,
          PageSize
        )

        if (Array.isArray(result)) {
          setCardsSecondTab(result) // 👈 داده‌های سطح 0 (پست‌های سازمانی اصلی)
        }
      }
    }
    if (selectedIdDepartment === 0) {
      // await handleCompanyClickSecondTab(expandedCompanyIdSecondTab)
      const result = await getChildrenFromServerSecondTab(
        companySelecSecondTabRef.current,
        null,
        text,
        PageNum,
        PageSize
      )

      if (Array.isArray(result)) {
        setCardsSecondTab(result) // 👈 داده‌های سطح 0 (پست‌های سازمانی اصلی)
      }
    }
    fromEditSecondTab = false
    setSelectedIdDepartment(0)
    //   const selectedCardData = findCardByIdSecondTab(selectedCardSecondTab, cardsSecondTab)
    //   if (selectedCardData?.HasChild) {
    //     forceRefreshCardSecondTab(selectedCardSecondTab)
    //   } else {
    //     forceRefreshCardSecondTab(selectedCardData.ParentDepartmentHierarchyId)
    //   }
    // }
  }

  // search department
  let trainingCodeAbortController02 = useRef(null)

  //reload data when scroll in lookup
  const loadDepartment = async (inputValue, loadedOptions, { page = 0 }) => {
    if (inputValue.length < 3) {
      // اگر کمتر از ۳ کاراکتر هست، هیچ چیزی لود نکن یا یک آرایه خالی برگردون
      return {
        options: [],
        hasMore: false,
        additional: {
          page: 0
        }
      }
    }
    // setShowTooltipDep(false)
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_DepartmentHierarchyListNameForsearchLoockup?searchName=${inputValue}&pageNumber=${
      page + 1
    }&pageSize=${pageSize}`

    // لغو درخواست قبلی (در صورت وجود)
    if (trainingCodeAbortController02.current) {
      trainingCodeAbortController02.current.abort()
    }

    // ایجاد کنترلر جدید
    trainingCodeAbortController02.current = new AbortController()
    const { signal } = trainingCodeAbortController02.current

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        signal
      })

      if (!response.ok) throw new Error('Network response was not ok')

      const data = await response.json()
      const options = data.map(item => ({
        value: item.PwaDepartmentHierarchyId,
        // label: item.JobPositionName
        label: `${item.DepartmentHierarchyCode} _ ${item.DepartmentHierarchyName}`,
        label01: item.DepartmentHierarchyCode,
        lebel02: item.DepartmentHierarchyName,
        companyName: item.CompanyName
        // positionCode: item.PositionCode,
        // positionName: item.PositionNote
      }))
      // چون تعداد کل داده رو نداریم، فرض می‌کنیم اگر تعداد داده کمتر از pageSize بود یعنی دیگه داده‌ای نیست
      const hasMore = data.length === pageSize

      return {
        options,
        hasMore,
        additional: {
          page: page + 1
        }
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          options: [],
          hasMore: false,
          additional: {
            page
          }
        }
      }
      // console.error("Failed to load teacher data:", error);
      return {
        options: [],
        hasMore: false,
        additional: {
          page
        }
      }
    }
  }
  useEffect(() => {
    if (department && department.value) {
      setExpandedCardsSecondTab({})
      handleSearchDepartment(department.value)
    }
  }, [department?.value])

  const handleSearchDepartment = departmentValue => {
    setLoading(true)
    fetch(
      `${BASE_URL}/GetPwaDepartmentHierarchyIds?PwaDepartmentHierarchyId=${departmentValue}`
    )
      .then(response => response.json())
      .then(data => {
        setSearchClickTreeSecondTab(data)

        setLoading(false)
        setCardItemSecondTab(data)
      })
      .catch(error => {
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
        // console.error('Error fetching data:', error);
      })
  }

  useEffect(() => {
    if (searchClickTreeSecondTab.length !== 0) {
      setExpandedCardsSecondTab({})
      setSearchCompany(searchClickTreeSecondTab[0].CompanyID)
      if (searchCompany === searchClickTreeSecondTab[0].CompanyID) {
        searchClickTreeSecondTab.map(elem => {
          handleSearchCardClickSecondTab(
            elem.PwaDepartmentHierarchyId,
            elem.CompanyID
          )
          // searchForceRefreshCardSecondTab(elem.CompanyID,elem.PwaDepartmentHierarchyId,text,PageNum,PageSize)
        })
      } else {
        handleCompanyClickSecondTab(searchClickTreeSecondTab[0].CompanyID)
        searchClickTreeSecondTab.map(elem => {
          handleSearchCardClickSecondTab(
            elem.PwaDepartmentHierarchyId,
            elem.CompanyID
          )
          // searchForceRefreshCardSecondTab(elem.CompanyID,elem.PwaDepartmentHierarchyId,text,PageNum,PageSize)
        })
      }
    }
  }, [searchClickTreeSecondTab])

  const handleOpenEditDialog = card => {
    if (!card?.PwaJobPositionDefinitionMasterId) return

    const id = card.PwaJobPositionDefinitionMasterId
    if (!userClickTree.includes(id)) {
      setUserClickTree(prev => [...prev, id])
    }
    // اگه همون آی‌دی قبلی هست، اول خالی کن بعد دوباره ست کن
    if (selectedIdJob === id) {
      setSelectedIdJob(-1) // مرحله ۱: پاک کردن انتخاب
      setTimeout(() => setSelectedIdJob(id), 0) // مرحله ۲: ست مجدد با تاخیر
    } else {
      setSelectedIdJob(id)
    }
  }
  const handleOpenEditDialogSecondTab = card => {
    if (!card?.PwaDepartmentHierarchyId) return

    const id = card.PwaDepartmentHierarchyId
    if (!userClickTreeSecondTab.includes(id)) {
      setUserClickTreeSecondTab(prev => [...prev, id])
    }
    if (selectedIdDepartment === id) {
      setSelectedIdDepartment(-1)
      setTimeout(() => setSelectedIdDepartment(id), 0)
    } else {
      setSelectedIdDepartment(id)
    }
  }
  const handleCloseDELETE = () => {
    setOpenAlert(false)
    setCardItem({})
  }
  //delete certificate
  const handleDeleteItem = card => {
    setOpenAlert(true)
    setCardPwaTrainerId(card.PwaJobPositionDefinitionMasterId)
    // setParentJobPositionDefinitionMasterId(card.CompanyID)
    setParentJobPositionDefinitionMasterId(
      card.ParentJobPositionDefinitionMasterId
    )
  }
  const deleteCertificate = async e => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await fetch(
        `${BASE_URL}/DeletePWA_Training_JobPositionDefinition?PwaJobPositionDefinitionMasterId=${cardPwaTrainerId}`,
        { method: 'DELETE' }
      )

      if (!response.ok) {
        throw new Error('خطا در حذف آیتم')
      }
      const result = await response.json()
      if (!result.IsInsert) {
        setOpenAlert(false)
        showToast('error', result.Note)
        setLoading(false)
        return
      } else {
        setOpenAlert(false)
        refreshBranch()
        setSelectedIdJob(0)
        setSelectedCard(null)
        showToast('success', result.Note)
        setLoading(false)
        return
      }
    } catch (error) {
      //console.error('خطا در حذف:', error);
      setLoading(false)
      showToast(
        'error',
        'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
      )
    }
    setSelectedIdJob(-1)
  }

  const handleCloseDELETESecondTab = () => {
    setOpenAlertSecondTab(false)
    setCardItemSecondTab({})
  }
  const handleDeleteItemSecondTab = card => {
    setOpenAlertSecondTab(true)
    setCardPwaTrainerId(card.PwaDepartmentHierarchyId)
    setParentDepart(card.ParentDepartmentHierarchyId)
    //  setParentJobPositionDefinitionMasterId(
    //   card.CompanyID
    // )
  }
  const deleteCertificateSecondTab = async e => {
    e.preventDefault()
    try {
      setLoading(true)
      const response = await fetch(
        `${BASE_URL}/DeletePWA_Training_DepartmentHierarchy?PwaDepartmentHierarchyId=${cardPwaTrainerId}`,
        { method: 'DELETE' }
      )

      if (!response.ok) {
        throw new Error('خطا در حذف آیتم')
      }
      const result = await response.json()
      if (!result.IsInsert) {
        setOpenAlertSecondTab(false)
        showToast('error', result.Note)
        setLoading(false)
        return
      } else {
        setOpenAlertSecondTab(false)
        refreshBranchSecondTab()
        setSelectedIdDepartment(0)
        setSelectedCardSecondTab(null)
        showToast('success', result.Note)
        setLoading(false)
        return
      }
    } catch (error) {
      //console.error('خطا در حذف:', error);
      setLoading(false)
      showToast(
        'error',
        'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
      )
    }
    setSelectedIdDepartment(-1)
  }
  useEffect(() => {
    setUserClickTree([])
    setJobSearch({})
    if (selectedIdJob >= 0) {
      setSelectedIdJob(-1)
    }
  }, [selectedCompanyId])
  useEffect(() => {
    setUserClickTreeSecondTab([])
    setDepartment({})
    // setSearchClickTreeSecondTab([])
    // setExpandedCardsSecondTab({})
    if (selectedIdDepartment >= 0) {
      setSelectedIdDepartment(-1)
    }
  }, [selectedCompanyIdDepartment])

  return (
    <>
      {loading === true && (
        <div>
          <Backdrop
            sx={theme => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
            open={loading}
          >
            <CircularProgress color='inherit' />
          </Backdrop>
        </div>
      )}
      <div className='content-wrapper mt-1'>
        <Toast ref={myToast01} position='top-center' />
        <div
          className='container-xxl flex-grow-1 container-p-y'
          style={{ marginTop: '1rem' }}
        >
          <h5 className='py-2 breadcrumb-wrapper mb-1'>
            <span className='text-muted fw-light'>&zwnj;منو /</span> ساختار
            سازمانی&zwnj;
          </h5>

          <div className='col-12 card mb-2' style={{ minHeight: '84vh' }}>
            <form>
              <div
                style={{
                  marginBottom: '1rem',
                  padding: '0.5rem'
                }}
              >
                <div className='card-body' style={{ minHeight: '771px' }}>
                  <div className='row d-flex justify-content-center'>
                    <ThemeProvider theme={theme}>
                      <div
                        className='col-12 col-lg-12 col-md-12 col-sm-12 flex gap-2 gap-xxl-2 gap-xl-2 gap-lg-2 gap-md-2 gap-sm-2'
                        style={{
                          borderRadius: '6px',
                          color: 'rgba(0, 0, 0, 0.87)',
                          display: 'flex',
                          justifyContent: 'flex-start',
                          flexWrap: 'nowrap',
                          // gap: '6px',
                          marginTop: '15px',
                          padding: '0px'
                        }}
                      >
                        <div
                          style={{
                            width: '100%'
                          }}
                        >
                          <Box sx={{ width: '100%' }}>
                            <Box
                              sx={{ borderBottom: 1, borderColor: 'divider' }}
                            >
                              <Tabs
                                value={value}
                                onChange={handleChangeTab}
                                aria-label='basic tabs example'
                              >
                                <Tab
                                  label='ساختار دپارتمان'
                                  {...a11yProps(0)}
                                />
                                <Tab label='پست سازمانی' {...a11yProps(1)} />
                                {/* <Tab label="Item Three" {...a11yProps(2)} /> */}
                              </Tabs>
                            </Box>
                            <CustomTabPanel value={value} index={0}>
                              <div
                                style={{
                                  width: '100%',
                                  display: 'flex',
                                  flexDirection: 'row',
                                  gap: '20px'
                                }}
                              >
                                <div style={{ width: '30vw' }}>
                                  {/* search box */}
                                  <div
                                    className='col-12 row d-flex justify-content-start'
                                    style={{
                                      position: 'sticky',
                                      top: '93px',
                                      backgroundColor: 'white',
                                      borderRadius: '5px',
                                      padding: '8px',
                                      zIndex: '1'
                                    }}
                                  >
                                    {/* جستجو */}
                                    <div className='col-6 col-xxl-9 col-xl-9 col-lg-9 col-md-9 col-sm-6 mb-1 px-0'>
                                      <AsyncPaginate
                                        placeholder='جستجو'
                                        menuPortalTarget={null}
                                        key={`department-${
                                          department?.value || 'empty'
                                        }-${filterTestNum.length}`}
                                        value={department}
                                        isLoading={isDataLoading}
                                        loadOptions={loadDepartment}
                                        onChange={selected => {
                                          if (selected) {
                                            setSelectedCardSecondTab(0)
                                            setDepartment({
                                              value: selected.value,
                                              label: selected.label,
                                              lebel02: selected.lebel02
                                            })
                                          } else {
                                            setDepartment(null)
                                          }
                                        }}
                                        getOptionLabel={e => (
                                          <div
                                            style={{
                                              display: 'flex',
                                              justifyContent: 'space-between',
                                              width: '100%',
                                              alignItems: 'center'
                                            }}
                                          >
                                            <div
                                              style={{
                                                textAlign: 'right',
                                                flex: '3'
                                              }}
                                            >
                                              {e.label}
                                            </div>
                                            <div
                                              style={{
                                                textAlign: 'right',
                                                flex: '3'
                                              }}
                                            >
                                              {e.companyName}
                                            </div>
                                          </div>
                                        )}
                                        onInputChange={inputValue => {
                                          setText02(inputValue)
                                          if (
                                            inputValue.length < 3 &&
                                            inputValue.length !== 0
                                          ) {
                                            setShowTooltipDep(true)
                                          } else {
                                            setShowTooltipDep(false)
                                          }
                                          return inputValue
                                        }}
                                        isClearable={true}
                                        additional={{
                                          page: 0 // شروع از صفحه ۱
                                        }}
                                        styles={{
                                          menuList: provided => ({
                                            ...provided,
                                            maxHeight: '180px',
                                            overflowY: 'auto'
                                          }),
                                          menu: provided => ({
                                            ...provided,
                                            zIndex: 9999
                                          }),
                                          control: provided => ({
                                            ...provided,
                                            fontSize: '10.666px'
                                          }),
                                          option: provided => ({
                                            ...provided,
                                            fontSize: '12px'
                                          })
                                        }}
                                      />
                                      {showTooltipDep && (
                                        <div
                                          style={{
                                            position: 'absolute',
                                            top: '-36px',
                                            right: '0px',
                                            backgroundColor: '#fffbe6',
                                            color: '#856404',
                                            padding: '6px 12px',
                                            borderRadius: '6px',
                                            fontSize: '13px',
                                            boxShadow:
                                              '0px 2px 8px rgba(0, 0, 0, 0.15)',
                                            zIndex: 10000,
                                            border: '1px solid #ffeeba',
                                            maxWidth: '220px',
                                            whiteSpace: 'nowrap'
                                          }}
                                        >
                                          <div
                                            style={{
                                              position: 'absolute',
                                              bottom: '-6px',
                                              right: '10px',
                                              width: 0,
                                              height: 0,
                                              borderLeft:
                                                '6px solid transparent',
                                              borderRight:
                                                '6px solid transparent',
                                              borderTop: '6px solid #fffbe6',
                                              filter:
                                                'drop-shadow(0 1px 1px rgba(0,0,0,0.1))'
                                            }}
                                          ></div>
                                          حداقل ۳ کاراکتر باید بنویسید
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  {/* نمایش شرکت‌ها */}
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '10px',
                                      marginBottom: '20px',
                                      width: '20vw',
                                      overflowX: 'scroll'
                                    }}
                                  >
                                    {companiesName.map(company => (
                                      <div key={`Department-${company.id}`}>
                                        <div
                                          onClick={() => {
                                            if (
                                              selectedCompanyIdDepartment ===
                                              company.id
                                            ) {
                                              setSearchCompany(null)
                                            } else if (
                                              selectedCompanyIdDepartment ===
                                              null
                                            ) {
                                              setSearchCompany(null)
                                              if (!searchCompany) {
                                                setSearchCompany(company.id)
                                              }
                                            } 

                                            setSelectedCompanyIdDepartment(
                                              company.id
                                            )
                                            companySelecSecondTabRef.current =
                                              company.id
                                            handleCompanyClickSecondTab(
                                              company.id
                                            )
                                          }}
                                          style={{
                                            width: '100%',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '6px 10px',
                                            borderRadius: '6px',
                                            userSelect: 'none',
                                            transition: 'background-color 0.3s',
                                            fontSize: '12px',
                                            position: 'relative',
                                            backgroundColor:
                                              expandedCompanyIdSecondTab ===
                                              company.id
                                                ? '#f0e6ff'
                                                : 'transparent'
                                          }}
                                          onMouseEnter={e => {
                                            if (
                                              expandedCompanyIdSecondTab !==
                                              company.id
                                            )
                                              e.currentTarget.style.backgroundColor =
                                                '#f0e6ff'
                                          }}
                                          onMouseLeave={e => {
                                            if (
                                              expandedCompanyIdSecondTab !==
                                              company.id
                                            )
                                              e.currentTarget.style.backgroundColor =
                                                'transparent'
                                          }}
                                        >
                                          <FontAwesomeIcon
                                            // icon={faFolderOpen}
                                            icon={
                                              expandedCompanyIdSecondTab ===
                                              company.id
                                                ? faFolderOpen
                                                : faFolderClosed
                                            }
                                            style={{
                                              fontSize: '17px',
                                              color: 'rgb(177 94 255)',
                                              cursor: 'pointer',
                                              transition: 'all 500ms linear'
                                            }}
                                          />
                                          <span style={{ fontSize: '12px' }}>
                                            {company.name}
                                          </span>
                                          {/* فقط وقتی این شرکت انتخاب شده باشه نمایش بده */}
                                          {selectedCompanyIdDepartment ===
                                            company.id && (
                                            <div
                                              style={{
                                                position: 'absolute',
                                                left: '10px',
                                                zIndex: '2'
                                              }}
                                            >
                                              {selectedIdDepartment !== 0 && (
                                                <CustomButton
                                                  onClick={e => {
                                                    e.stopPropagation()
                                                    setSelectedIdDepartment(0)
                                                    // handleClose()
                                                  }}
                                                  style={{
                                                    outline: 'none',
                                                    position: 'relative'
                                                  }}
                                                >
                                                  <FontAwesomeIcon
                                                    icon={faFileCirclePlus}
                                                    style={{ fontSize: '16px' }}
                                                  />
                                                </CustomButton>
                                              )}
                                            </div>
                                          )}
                                        </div>

                                        {/* فقط اگر این کمپانی انتخاب شده بود، نمایش بده */}
                                        {expandedCompanyIdSecondTab ===
                                          company.id && (
                                          <>
                                            <div
                                              className='col-12 col-lg-12 col-md-12 col-sm-12'
                                              style={{
                                                width: '94%',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'center',
                                                padding: '0',
                                                gap: '16px',
                                                marginRight: '25px'
                                              }}
                                            >
                                              <Box
                                                className='col-11'
                                                sx={{
                                                  width: '100%',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  padding: 0
                                                }}
                                              >
                                                {renderTreeSecondTab([
                                                  ...cardsFirstSecondTab,
                                                  ...cardsSecondSecondTab
                                                ])}
                                              </Box>
                                            </div>
                                          </>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <div
                                  style={{
                                    width: '80%',
                                    position: 'relative',
                                    left: '50px'
                                  }}
                                >
                                  {selectedIdDepartment >= 0 && (
                                    <DetailsDepartmentDefinitionList
                                      idJobDepartment={selectedIdDepartment}
                                      idCompanyDepartment={
                                        selectedCompanyIdDepartment
                                      }
                                      onRefreshBranchDepartment={
                                        refreshBranchSecondTab
                                      }
                                    />
                                  )}
                                </div>
                              </div>
                            </CustomTabPanel>
                            <CustomTabPanel value={value} index={1}>
                              <div
                                style={{
                                  width: '100%',
                                  display: 'flex',
                                  flexDirection: 'row',
                                  gap: '20px'
                                }}
                              >
                                <div style={{ width: '30vw' }}>
                                  {/* search box */}
                                  <div
                                    className='col-12 row d-flex justify-content-start'
                                    style={{
                                      position: 'sticky',
                                      top: '93px',
                                      backgroundColor: 'white',
                                      borderRadius: '5px',
                                      padding: '8px',
                                      zIndex: '1'
                                    }}
                                  >
                                    <div className='col-6 col-xxl-9 col-xl-9 col-lg-9 col-md-9 col-sm-6 mb-1 px-0'>
                                      <AsyncPaginate
                                        placeholder='جستجو'
                                        menuPortalTarget={null}
                                        key={`jobSearch-${
                                          jobSearch?.value || 'empty'
                                        }-${filterTestNum01.length}`}
                                        value={jobSearch}
                                        isLoading={isDataLoading}
                                        loadOptions={loadJobSearch}
                                        getOptionLabel={e => (
                                          <div
                                            style={{
                                              display: 'flex',
                                              justifyContent: 'space-between',
                                              width: '100%',
                                              alignItems: 'center'
                                            }}
                                          >
                                            <div
                                              style={{
                                                textAlign: 'right',
                                                flex: '3'
                                              }}
                                            >
                                              {e.label}
                                            </div>
                                            <div
                                              style={{
                                                textAlign: 'right',
                                                flex: '3'
                                              }}
                                            >
                                              {e.companyName}
                                            </div>
                                          </div>
                                        )}
                                        onChange={selected => {
                                          if (selected) {
                                            setSelectedCard(0)
                                            setJobSearch({
                                              value: selected.value,
                                              label: selected.label,
                                              lebel02: selected.lebel02
                                              // companyId: selected.companyId,
                                              // positionCode: selected.positionCode,
                                              // positionName: selected.positionName
                                            })
                                          } else {
                                            setJobSearch(null)
                                          }
                                        }}
                                        // onInputChange={inputValue => {
                                        //   setText01(inputValue)
                                        //   return inputValue
                                        // }}
                                        onInputChange={inputValue => {
                                          setText01(inputValue)
                                          if (
                                            inputValue.length < 3 &&
                                            inputValue.length !== 0
                                          ) {
                                            setShowTooltipJob(true)
                                          } else {
                                            setShowTooltipJob(false)
                                          }
                                          return inputValue
                                        }}
                                        isClearable={true}
                                        additional={{
                                          page1: 0 // شروع از صفحه ۱
                                        }}
                                        styles={{
                                          menuList: provided => ({
                                            ...provided,
                                            maxHeight: '180px', // ارتفاع حداکثر منو
                                            overflowY: 'auto' // اگر آیتم زیاد شد اسکرول بیاد
                                          }),
                                          menu: provided => ({
                                            ...provided,
                                            zIndex: 9999 // اگه منو زیر المان‌ها میفته
                                          }),
                                          control: provided => ({
                                            ...provided,
                                            fontSize: '10.666px'
                                          }),
                                          option: provided => ({
                                            ...provided,
                                            fontSize: '12px'
                                          })
                                        }}
                                      />
                                      {showTooltipJob && (
                                        <div
                                          style={{
                                            position: 'absolute',
                                            top: '-36px',
                                            right: '0px',
                                            backgroundColor: '#fffbe6',
                                            color: '#856404',
                                            padding: '6px 12px',
                                            borderRadius: '6px',
                                            fontSize: '13px',
                                            boxShadow:
                                              '0px 2px 8px rgba(0, 0, 0, 0.15)',
                                            zIndex: 10000,
                                            border: '1px solid #ffeeba',
                                            maxWidth: '220px',
                                            whiteSpace: 'nowrap'
                                          }}
                                        >
                                          <div
                                            style={{
                                              position: 'absolute',
                                              bottom: '-6px',
                                              right: '10px',
                                              width: 0,
                                              height: 0,
                                              borderLeft:
                                                '6px solid transparent',
                                              borderRight:
                                                '6px solid transparent',
                                              borderTop: '6px solid #fffbe6',
                                              filter:
                                                'drop-shadow(0 1px 1px rgba(0,0,0,0.1))'
                                            }}
                                          ></div>
                                          حداقل ۳ کاراکتر باید بنویسید
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                  {/* نمایش شرکت‌ها */}
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '10px',
                                      marginBottom: '20px',
                                      width: '20vw',
                                      overflowX: 'scroll'
                                    }}
                                  >
                                    {companiesName.map(company => (
                                      <div key={`FirstTab-${company.id}`}>
                                        <div
                                          onClick={() => {
                                            if (
                                              selectedCompanyId === company.id
                                            ) {
                                              setSearchCompanyJob(null)
                                            } else if (
                                              selectedCompanyId === null
                                            ) {
                                              setSearchCompanyJob(null)
                                              if (!searchCompanyJob) {
                                                setSearchCompanyJob(company.id)
                                              }
                                            }
                                            setSelectedCompanyId(company.id)
                                            companySelecRef.current = company.id
                                            handleCompanyClick(company.id)
                                          }}
                                          style={{
                                            width: '100%',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                            padding: '6px 10px',
                                            borderRadius: '6px',
                                            userSelect: 'none',
                                            transition: 'background-color 0.3s',
                                            fontSize: '12px',
                                            position: 'relative',
                                            backgroundColor:
                                              expandedCompanyId === company.id
                                                ? '#f0e6ff'
                                                : 'transparent'
                                          }}
                                          onMouseEnter={e => {
                                            if (
                                              expandedCompanyId !== company.id
                                            )
                                              e.currentTarget.style.backgroundColor =
                                                '#f0e6ff'
                                          }}
                                          onMouseLeave={e => {
                                            if (
                                              expandedCompanyId !== company.id
                                            )
                                              e.currentTarget.style.backgroundColor =
                                                'transparent'
                                          }}
                                        >
                                          <FontAwesomeIcon
                                            // icon={faFolderClosed}
                                            icon={
                                              expandedCompanyId === company.id
                                                ? faFolderOpen
                                                : faFolderClosed
                                            }
                                            style={{
                                              fontSize: '17px',
                                              color: 'rgb(177 94 255)',
                                              cursor: 'pointer',
                                              transition: 'all 500ms linear'
                                            }}
                                          />
                                          <span style={{ fontSize: '12px' }}>
                                            {company.name}
                                          </span>
                                          {/* فقط وقتی این شرکت انتخاب شده باشه نمایش بده */}
                                          {selectedCompanyId === company.id && (
                                            <div
                                              style={{
                                                position: 'absolute',
                                                left: '10px',
                                                zIndex: '2'
                                              }}
                                            >
                                              {selectedIdJob !== 0 && (
                                                <CustomButton
                                                  onClick={e => {
                                                    e.stopPropagation()
                                                    setSelectedIdJob(0)
                                                    // handleClose()
                                                  }}
                                                  style={{
                                                    outline: 'none',
                                                    position: 'relative'
                                                  }}
                                                >
                                                  <FontAwesomeIcon
                                                    icon={faFileCirclePlus}
                                                    style={{ fontSize: '16px' }}
                                                  />
                                                </CustomButton>
                                              )}
                                            </div>
                                          )}
                                        </div>

                                        {/* فقط اگر این کمپانی انتخاب شده بود، نمایش بده */}
                                        {expandedCompanyId === company.id && (
                                          <>
                                            <div
                                              className='col-12 col-lg-12 col-md-12 col-sm-12'
                                              style={{
                                                width: '94%',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                justifyContent: 'center',
                                                padding: '0',
                                                gap: '16px',
                                                marginRight: '25px'
                                              }}
                                            >
                                              <Box
                                                className='col-11'
                                                sx={{
                                                  width: '100%',
                                                  display: 'flex',
                                                  flexDirection: 'column',
                                                  padding: 0
                                                }}
                                              >
                                                {renderTree([
                                                  ...cardsFirst,
                                                  ...cardsSecond
                                                ])}
                                              </Box>
                                            </div>
                                          </>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <div
                                  style={{
                                    width: '80%',
                                    position: 'relative',
                                    left: '50px'
                                  }}
                                >
                                  {selectedIdJob >= 0 && (
                                    <DetailsJobPositionDefinitionList
                                      idJob={selectedIdJob}
                                      idCompany={selectedCompanyId}
                                      // onSaveSuccess={refreshTree}
                                      onRefreshBranch={refreshBranch}
                                    />
                                  )}
                                </div>
                              </div>
                            </CustomTabPanel>

                            {/* <CustomTabPanel value={value} index={2}>
                              Item Three
                            </CustomTabPanel> */}
                          </Box>
                        </div>
                      </div>
                      {/*<div
                        className='col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center mt-4'
                        style={{
                          direction: 'rtl'
                        }}
                      >
                         <Stack
                          direction='row'
                          spacing={2}
                          alignItems='center'
                          justifyContent='center'
                          style={{
                            display: 'flex',
                            justifyContent: 'center',
                            textAlign: 'center'
                          }}
                        >
                          <Pagination
                            count={ToltalPage}
                            page={PageNum}
                            onChange={(event, value) => setPageNum(value)}
                            showFirstButton
                            showLastButton
                          />
                         
                          <Tooltip
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  width: '130px',
                                  fontSize: '13.5px',
                                  padding: '5px 5px',
                                  textAlign: 'center'
                                }
                              }
                            }}
                            placement='left'
                            title='تعداد آیتم های نمایش'
                            arrow
                          >
                            <FormControl size='small'>
                              <Select
                                value={PageSizeInput}
                                onChange={e => {
                                  setPageSizeInput(e.target.value)
                                  const parsed = parseInt(e.target.value, 10)
                                  setPageSize(parsed)
                                  setPageNum(1)
                                }}
                                displayEmpty
                                sx={{
                                  width: '65px',
                                  height: '30px',
                                  fontSize: '12px',
                                  textAlign: 'center',
                                  borderRadius: '5px',
                                  '.MuiSelect-select': {
                                    paddingRight: '10px',
                                    textAlign: 'center'
                                  }
                                }}
                              >
                                {[12, 24, 40, 64, 100].map(size => (
                                  <MenuItem key={size} value={size}>
                                    {size}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          </Tooltip> */}

                      {/* <Tooltip
                              componentsProps={{
                                tooltip: {
                                  sx: {
                                    width: '130px',
                                    fontSize: '13.5px',
                                    padding: '5px 5px',
                                    textAlign: 'center'
                                  }
                                }
                              }}
                              title='تغییر صفحه نمایش'
                              arrow
                            >
                                <div
                              style={{
                                position:'relative',
                              }}>
                              <input
                                type='text'
                                inputMode='numeric'
                                pattern='[0-9]*'
                                className='form-control text-end'
                                style={{
                                  width: '50px',
                                  fontSize: '10.666px',
                                  height: '30px',
                                  paddingRight:'25px',
                                }}
                                value={PageNumInput}
                                onChange={e => {
                                  const value = e.target.value
                                  if (/^\d*$/.test(value)) {
                                    setPageNumInput(value)
                                  }
                                }}
                                onBlur={() => {
                                  if (PageNumInput === '') {
                                    setPageNumInput(PageNum.toString())
                                  }
                                }}
                                onKeyDown={e => {
                                  if (e.key === 'Enter') {
                                    const parsed = parseInt(PageNumInput, 10)
                                    if (!isNaN(parsed) && parsed > 0) {
                                      setPageNum(parsed)
                                      // setPageNum(1) // بازگشت به صفحه اول
                                    }
                                  }
                                }}
                              />
                              <div
                                  style={{
                                    position: 'absolute',
                                    top:'5px',
                                    right:'4px'
                                  }}
                                >
                              <FontAwesomeIcon
                                    icon={faFile}
                                    style={{ fontSize: '15px',color:'#b2adad' }}
                                  />
                                </div>
                              </div>
                            </Tooltip> */}
                      {/* </Stack> 
                      </div>*/}

                      {openAlert && (
                        <React.Fragment>
                          <Dialog
                            open={openAlert}
                            onClose={handleCloseDELETE}
                            aria-labelledby='alert-dialog-title'
                            aria-describedby='alert-dialog-description'
                          >
                            <DialogContent>
                              <DialogContentText id='alert-dialog-description'>
                                آیا از حذف
                                <span style={{ color: '#ff00c8' }}>
                                  {' '}
                                  {cardItem.JobPositionName}{' '}
                                </span>
                                اطمینان دارید؟
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions style={{ marginTop: '-15px' }}>
                              <Button
                                onClick={deleteCertificate}
                                autoFocus
                                style={{ minWidth: '25px' }}
                              >
                                <FontAwesomeIcon
                                  icon={faCheck}
                                  style={{ fontSize: '25px', color: 'green' }}
                                />
                              </Button>
                              <Button
                                onClick={handleCloseDELETE}
                                style={{ minWidth: '25px' }}
                              >
                                <FontAwesomeIcon
                                  icon={faXmark}
                                  style={{ fontSize: '25px', color: 'red' }}
                                />
                              </Button>
                            </DialogActions>
                          </Dialog>
                        </React.Fragment>
                      )}
                      {openAlertSecondTab && (
                        <React.Fragment>
                          <Dialog
                            open={openAlertSecondTab}
                            onClose={handleCloseDELETESecondTab}
                            aria-labelledby='alert-dialog-title'
                            aria-describedby='alert-dialog-description'
                          >
                            <DialogContent>
                              <DialogContentText id='alert-dialog-description'>
                                آیا از حذف
                                <span style={{ color: '#ff00c8' }}>
                                  {' '}
                                  {
                                    cardItemSecondTab.DepartmentHierarchyName
                                  }{' '}
                                </span>
                                اطمینان دارید؟
                              </DialogContentText>
                            </DialogContent>
                            <DialogActions style={{ marginTop: '-15px' }}>
                              <Button
                                onClick={deleteCertificateSecondTab}
                                autoFocus
                                style={{ minWidth: '25px' }}
                              >
                                <FontAwesomeIcon
                                  icon={faCheck}
                                  style={{ fontSize: '25px', color: 'green' }}
                                />
                              </Button>
                              <Button
                                onClick={handleCloseDELETESecondTab}
                                style={{ minWidth: '25px' }}
                              >
                                <FontAwesomeIcon
                                  icon={faXmark}
                                  style={{ fontSize: '25px', color: 'red' }}
                                />
                              </Button>
                            </DialogActions>
                          </Dialog>
                        </React.Fragment>
                      )}
                    </ThemeProvider>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
export default JobPositionDefinitionList
