import { useState, useEffect, useRef, useContext } from 'react'
import Stack from '@mui/material/Stack'
import { theme } from '../theme'
import { ThemeProvider } from '@mui/material'
import { AsyncPaginate } from 'react-select-async-paginate'
import BASE_URL from '../../login/api/baseUrl'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import * as React from 'react'
import Button from '@mui/material/Button'
import List from '@mui/material/List'
// import Slide from '@mui/material/Slide'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { styled } from '@mui/material/styles'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell, { tableCellClasses } from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import { faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { Checkbox, FormControlLabel } from '@mui/material'
import '../assets/css/style.css'
import '../assets/css/toast.css'
import { Toast } from 'primereact/toast'
import 'primereact/resources/themes/saga-green/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import { useHistory } from 'react-router-dom'
import { useLocation } from 'react-router-dom'
import { TabsContext } from '../../../context/TabsContext'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import Tooltip from '@mui/material/Tooltip'
import Pagination from '@mui/material/Pagination'
import DatePicker from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import moment from 'jalali-moment'
import { digitsFaToEn } from '@persian-tools/persian-tools'
import Paper from '@mui/material/Paper'
import secureLocalStorage from 'react-secure-storage'

const CI = sessionStorage.getItem('companyId')
const UN = sessionStorage.getItem('userNamePWA')
const userName = localStorage.getItem('name')

const DetailsJobPositionDefinitionList = ({
  idJob,
  idCompany,
  onSaveSuccess,
  onRefreshBranch
}) => {
  const [editNamePerson, setEditNamePerson] = useState(false)
  const [loading, setLoading] = useState()
  const [text01, setText01] = useState('')
  const [text02, setText02] = useState('')
  const [jobPos, setJobPos] = useState('')
  const [isMained, setIsMained] = useState(false)
  const [cardItem, setCardItem] = useState({})
  const [selectedCompanies, setSelectedCompanies] = useState([])
  const selectRef = useRef()
  const [deleteFileAttach, setDeleteFileAttach] = useState([])
  const [ediatable, setEdiatable] = useState(true)
  const [person, setPerson] = useState({})
  const [postUp, setPostUp] = useState({})
  const [department, setDepartment] = useState({})
  const [openDialogNewTest, setOpenDialogNewTest] = useState(false)
  const [personListData, setPersonListData] = useState([])
  const [mainpersonListData, setMainPersonListData] = useState([])
  const [editingIndex, setEditingIndex] = useState(null)
  const [showTableTestNum, setShowTableTestNum] = useState(false)
  const [pwaIDindx, setPwaIDindx] = useState()
  const [note, setNote] = useState('')
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [PageNum, setPageNum] = useState(1)
  const [PageSize, setPageSize] = useState(10)
  const [ToltalPage, setToltalPage] = useState(1)
  const [postCode, setPostCode] = useState('')
  const [minimumPointsRate, setMinimumPointsRate] = useState('0')
  const [personnelToRender, setPersonnelToRender] = useState([])
  const [personnelListChange, setPersonnelListChange] = useState([])
  const [editIndexFapen, setEditIndexFapen] = useState(false)
  const [beginDate, setBeginDate] = useState('')
  const [finalBeginDate, setFinalBeginDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [finalEndDate, setFinalEndDate] = useState('')
  const [posType, setPosType] = useState()
  const PersonelCodeLogin = secureLocalStorage.getItem('PersonnelCode')
  const companyIdTree = idCompany
  
  // const id = location.state?.id;

  // console.log('Location state:', location.state);
  const { tabs = [], setTabs = () => {} } = useContext(TabsContext) || {}
  const companies = [
    { id: 1, name: 'آریا ترانسفو شرق' },
    { id: 2, name: 'آریا ترانسفو قدرت' },
    { id: 3, name: 'خدمات پس از فروش آریا ترانسفو' },
    { id: 4, name: 'ترانسفورماتور کوره آریا' },
    { id: 5, name: 'بازرگانی آریا ترانسفو' },
    { id: 6, name: 'خدماتی بازرگانی تجارت همیار ایرانیان' },
    { id: 7, name: 'فناوری اطلاعات آریا ترانسفو' }
  ]
  const selectedCompanyName = companies.find(c => c.id === companyIdTree)
  //show Toast
  /**
   * برای نمایش پیعام از این تابع استفاده میشود
   *@param {severityValue, summaryValue, detailValue}
   * severityValue: نوع پیغام
   * summaryValue: متن پیغام
   * detailValue : متن دقیقتر  جزئیات
   */
  const myToast01 = useRef(null)

  const showToast = (severityValue, summaryValue, detailValue) => {
    myToast01.current.show({
      severity: severityValue,
      summary: summaryValue,
      detail: detailValue,
      life: 2500
    })
  }
  /**
   * برای گرفتن id از تب اصلی به تب جزئیات با استفاده از آدرس url
   *اگر id باشد متد ادیت را فراخوانی میکند که این برای بازیابی اطلاعات ذخیره شده است
   */
  let masterID = 0
  // const query = new URLSearchParams(location.search)
  // const id = query.get('idJob')
  const id = idJob
  useEffect(() => {
    handleOpenEditDialog(id)
  }, [id])

  useEffect(() => {
    if (!id) {
      findCOde()
    }
  }, [])
  async function findCOde () {
    fetch(`${BASE_URL}/CalculationCodeJobPositionDefinition`)
      .then(response => response.json())
      .then(data => {
        setPostCode(data)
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
  //get teachers with companyid when turn on the switch btn and checkbox chasnged
  const compareAndSendDataPersoChange = async () => {
    const priority = { d: 0, u: 1, i: 2 }

    const sortedList = personnelListChange.slice().sort((a, b) => {
      return priority[a.changesField] - priority[b.changesField]
    })
    return sortedList
  }
  //get lookUp نام تست
  let trainingCodeAbortController01 = useRef(null)

  //reload data when scroll in lookup
  const loadPostUp = async (inputValue, loadedOptions, { page = 0 }) => {
    if (id) {
      masterID = id
    }
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_JobPositionDefinitionListForJobPositionLookUp?CompanyID=${companyIdTree}&PwaJobPositionDefinitionMasterId=${masterID}&searchName=${inputValue}&pageNumber=${
      page + 1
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
        lebel02: item.JobPositionName
        // companyId: item.CompanyID,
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

  //department
  let trainingCodeAbortController02 = useRef(null)

  //reload data when scroll in lookup
  const loadDepartment = async (inputValue, loadedOptions, { page = 0 }) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_DepartmentHierarchyLookUpWithCompanyID?CompanyID=${companyIdTree}&PwaDepartmentHierarchyId=${0}&searchName=${inputValue}&pageNumber=${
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
        lebel02: item.DepartmentHierarchyName
        // companyId: item.CompanyID,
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
  //get lookUp نام تست
  let trainingCodeAbortController = useRef(null)

  let trainingCodeAbortController03 = useRef(null)

  const loadposType = async (inputValue, loadedOptions, { page = 0 }) => {
    if (id) {
      masterID = id
    }
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_LtPositionTypeList?searchName=${inputValue}&pageNumber=${
      page + 1
    }&pageSize=${pageSize}`

    // لغو درخواست قبلی (در صورت وجود)
    if (trainingCodeAbortController03.current) {
      trainingCodeAbortController03.current.abort()
    }

    // ایجاد کنترلر جدید
    trainingCodeAbortController03.current = new AbortController()
    const { signal } = trainingCodeAbortController03.current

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
        value: item.PwaLtPositionTypeId,
        // label: item.JobPositionName
        label: `${item.PositionType}`,
        lebel02: item.PositionType
        // companyId: item.CompanyID,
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
  //reload data when scroll in lookup
  const loadTestNum = async (inputValue, loadedOptions, { page = 0 }) => {
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetEmployeeLookup?searchName=${inputValue}&pageNumber=${
      page + 1
    }&pageSize=${pageSize}`

    // لغو درخواست قبلی (در صورت وجود)
    if (trainingCodeAbortController.current) {
      trainingCodeAbortController.current.abort()
    }

    // ایجاد کنترلر جدید
    trainingCodeAbortController.current = new AbortController()
    const { signal } = trainingCodeAbortController.current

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
        value: item.PersonnelCode,
        label: item.EmployeeName,
        companyId: item.CompanyID,
        positionCode: item.PositionCode,
        positionName: item.PositionNote,
        personelCode: item.personnelCode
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
  const handleOpenDialogNewPerson = async () => {
    // await getNewTest();
    setPerson({})
    setNote('')
    setBeginDate('')
    setFinalBeginDate('')
    setEndDate('')
    setFinalEndDate('')
    setOpenDialogNewTest(true)
  }
  const handleEditPerson = async index => {
    // getTestNum();
    const item = personnelToRender[index]
    setPwaIDindx(item.pwaJobPositionDefinitionDetailId)
    setPerson({
      value: item.personnelCode,
      label: item.employeeFullName,
      companyId: item.companyID,
      positionCode: item.positionCode,
      positionName: item.positionName,
      personelCode: item.personnelCode
    })
    setNote(item.description)
    setEditingIndex(index)
    setOpenDialogNewTest(true)
    setBeginDate(item.startDate)
    setEndDate(item.endDate)
    setFinalBeginDate(item.finalstartDate)
    setFinalEndDate(item.finalendDate)
    setIsMained(item.isMain)
    setEditNamePerson(true)
  }

  const handleDeletePerson = indexToRemove => {
    const selectedItem = personnelToRender[indexToRemove]

    const personCodeToRemove = selectedItem.personnelCode
    const startDateToRemove = selectedItem.startDate
    // اگه این آیتم جدید هست، فقط از لیست‌ها حذفش کن
    if (selectedItem.pwaJobPositionDefinitionDetailId === 0) {
      setPersonnelToRender(prev => prev.filter((_, i) => i !== indexToRemove))
      setPersonnelListChange(
        prev =>
          prev.filter(
            item =>
              !(
                item.personnelCode === personCodeToRemove &&
                item.startDate === startDateToRemove
              )
          )
        // prev.filter(item => !(item.personnelCode === personCodeToRemove && item.startDate === '2025-01-01'))
      )
      return
    }

    // برای آیتم‌های سروری (pwaWorkshopDetailId > 0)
    setPersonnelListChange(prev => {
      // پیدا کردن اندیس آیتم با همان personCode
      const idx = prev.findIndex(
        item =>
          item.personnelCode === personCodeToRemove &&
          item.startDate === startDateToRemove
      )

      if (idx !== -1) {
        // اگر پیدا شد، changesField رو به 'd' تغییر بده
        const updated = [...prev]
        updated[idx] = { ...updated[idx], changesField: 'd' }
        return updated
      } else {
        // اگر پیدا نشد، یعنی هنوز تو personnelListChange نیست، پس اضافه‌ش کن
        return [...prev, { ...selectedItem, changesField: 'd' }]
      }
    })

    // بروز کردن personnelToRender هم changesField به 'd' می‌خواد
    setPersonnelToRender(prev =>
      prev.map((item, i) =>
        i === indexToRemove ? { ...item, changesField: 'd' } : item
      )
    )

    // اگر لازم داری می‌تونی مشابهش برای mainPersonnelList هم انجام بدی
    // setMainPersonnelList(...) در صورت نیاز
  }

  // async function duplicateFunc () {
  //     try {
  //       const response = await fetch(
  //         `${BASE_URL}/CheckWorkshopDetailRow?workShopMasterId=${masterID}&personnelCode=${personsData.value}`
  //       )
  //       const result = await response.json()
  //       return result // حتما مقدار را return کن
  //     } catch (error) {
  //       showToast(
  //         'error',
  //         'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
  //       )
  //     }
  //   }
  const handleSaveNewPerson = async event => {
    event.preventDefault()
    if (!person || Object.keys(person).length === 0) {
      showToast('warn', 'نام شخص رااتخاب کنید.')
      return
    }
    if (finalBeginDate === '') {
      showToast('warn', 'تاریخ شروع را انتخاب نمایید.')
      return
    }
    const personCodeUnic = person.personelCode

    const findIDX = personnelListChange.findIndex(
      item =>
        item.personnelCode === personCodeUnic && item.startDate === beginDate
    )
    /****************** */
    let dupliCheck
    // const item = personnelListChange.find(
    //   item => item.personCode === personsData.value && item.changesField === 'd'
    // )
    // if (item) {
    //   if (item.changesField !== 'd') {
    //     if (pwaIDindx === undefined) {
    //       // dupliCheck = await duplicateFunc()
    //     }
    //   }
    // } else {
    //   if (pwaIDindx === undefined) {
    //     // dupliCheck = await duplicateFunc()
    //   }
    // }

    // if (dupliCheck === false) {
    //   showToast('warn', ' این پرسنل قبلا اضافه شده است.')
    //   return
    // }
    // const duplicateIndex = personnelToRender.findIndex(
    //   (item, index) =>
    //     // item.personCode === personsData.value &&
    //     index !== editingIndex &&
    //     item.changesField !== 'd'
    // )

    // if (duplicateIndex !== -1) {
    //   showToast('warn', ' این پرسنل قبلا اضافه شده است.')
    //   return
    // }
    /******************* */
    // const isDuplicate = personnelToRender.some(
    //   (item, idx) => (item.personnelCode === person.value && idx !== editingIndex && convertGregorianToJalaaliDateOnly(beginDate) === item.finalstartDate)
    // )
    // if (isDuplicate) {
    //   showToast('warn', 'این پرسنل قبلا اضافه شده است.')
    //   return
    // }

    // const findIDX = personnelListChange.findIndex(
    //   item => item.pwaJobPositionDefinitionDetailId === pwaIDindx
    // )
    // const newPerson = {
    //   pwaJobPositionDefinitionMasterId:
    //     editingIndex !== null &&
    //     personListData[editingIndex]?.pwaJobPositionDefinitionMasterId
    //       ? personListData[editingIndex].pwaJobPositionDefinitionMasterId
    //       : 0,

    //   pwaJobPositionDefinitionDetailId:
    //     editingIndex !== null &&
    //     personListData[editingIndex]?.pwaJobPositionDefinitionDetailId
    //       ? personListData[editingIndex].pwaJobPositionDefinitionDetailId
    //       : 0,
    //   companyID: person.companyId,

    //   employeeFullName: person.label,
    //   personnelCode: person.value,
    //   positionCode: person.positionCode,
    //   positionName: person.positionName,
    //   description: note,
    //   changesField:
    //     editingIndex !== null &&
    //     personListData[editingIndex]?.PwaDefineTestSurveyId !== 0
    //       ? 'u'
    //       : 'i'
    // }

    // const newMainPerson = {
    //   pwaJobPositionDefinitionMasterId:
    //     findIDX !== null &&
    //     mainpersonListData[findIDX]?.pwaJobPositionDefinitionMasterId
    //       ? mainpersonListData[findIDX].pwaJobPositionDefinitionMasterId
    //       : 0,

    //   pwaJobPositionDefinitionDetailId:
    //     findIDX !== null &&
    //     mainpersonListData[findIDX]?.pwaJobPositionDefinitionDetailId
    //       ? mainpersonListData[findIDX].pwaJobPositionDefinitionDetailId
    //       : 0,
    //   companyID: person.companyId,

    //   employeeFullName: person.label,
    //   personnelCode: person.value,
    //   positionCode: person.positionCode,
    //   positionName: person.positionName,
    //   description: note,
    //   changesField:
    //     findIDX !== null &&
    //     mainpersonListData[findIDX]?.PwaDefineTestSurveyId !== 0
    //       ? 'u'
    //       : 'i'
    // }
    const newPerson = {
      pwaJobPositionDefinitionMasterId:
        editingIndex !== null &&
        personnelToRender[editingIndex]?.pwaJobPositionDefinitionMasterId
          ? personnelToRender[editingIndex].pwaJobPositionDefinitionMasterId
          : 0,

      pwaJobPositionDefinitionDetailId:
        editingIndex !== null &&
        personnelToRender[editingIndex]?.pwaJobPositionDefinitionDetailId
          ? personnelToRender[editingIndex].pwaJobPositionDefinitionDetailId
          : 0,
      companyID: person.companyId,

      employeeFullName: person.label,
      personnelCode: person.value,
      positionCode: person.positionCode,
      positionName: person.positionName,
      startDate: beginDate,
      endDate: endDate,
      finalstartDate: finalBeginDate,
      finalendDate: finalEndDate,
      description: note,
      isMain: isMained,
      changesField:
        editingIndex !== null &&
        personnelToRender[editingIndex]?.pwaJobPositionDefinitionDetailId !== 0
          ? 'u'
          : 'i'
    }

    const newMainChangePerson = {
      pwaJobPositionDefinitionMasterId:
        findIDX !== null &&
        personnelListChange[findIDX]?.pwaJobPositionDefinitionMasterId
          ? personnelListChange[findIDX].pwaJobPositionDefinitionMasterId
          : 0,

      pwaJobPositionDefinitionDetailId:
        findIDX !== null &&
        personnelListChange[findIDX]?.pwaJobPositionDefinitionDetailId
          ? personnelListChange[findIDX].pwaJobPositionDefinitionDetailId
          : 0,
      companyID: person.companyId,
      employeeFullName: person.label,
      personnelCode: person.value,
      positionCode: person.positionCode,
      positionName: person.positionName,
      startDate: beginDate,
      endDate: endDate,
      finalstartDate: finalBeginDate,
      finalendDate: finalEndDate,
      description: note,
      isMain: isMained,
      changesField:
        findIDX !== null &&
        personnelListChange[findIDX]?.pwaJobPositionDefinitionDetailId !== 0
          ? 'u'
          : 'i'
    }
    // if (editingIndex !== null) {
    //   // ویرایش مورد موجود
    //   setPersonListData(prev => {
    //     const updated = [...prev]
    //     updated[editingIndex] = newPerson
    //     return updated
    //   })
    //   setMainPersonListData(prev => {
    //     const updated = [...prev]
    //     updated[findIDX] = newMainPerson
    //     return updated
    //   })
    // } else {
    //   setPersonListData(prev => [...prev, newPerson])
    //   setMainPersonListData(prev => [...prev, newMainPerson])
    // }

    if (editingIndex !== null) {
      // ویرایش مورد موجود
      // setPersonnelList(prev => {
      //   const updated = [...prev]
      //   updated[editingIndex] = newPersonnel
      //   return updated
      // })
      setPersonnelToRender(prev => {
        const updated = [...prev]
        updated[editingIndex] = newPerson
        return updated
      })
      if (findIDX > -1) {
        setPersonnelListChange(prev => {
          const updated = [...prev]
          updated[findIDX] = newMainChangePerson
          return updated
        })
      } else {
        setPersonnelListChange(prev => [...prev, newPerson])
      }
    } else {
      // افزودن مورد جدید
      // setPersonnelList(prev => [...prev, newPersonnel])
      setPersonnelToRender(prev => [...prev, newPerson])
      setPersonnelListChange(prev => [...prev, newPerson])
      // setMainPersonnelList(prev => [...prev, newPersonnel])
    }
    setPwaIDindx()
    setShowTableTestNum(true)
    setOpenDialogNewTest(false)
    setPerson(null)
    setIsMained(false)
    setEditingIndex(null)
    handleCloseDialogNewPerson()
    setEditNamePerson(false)
  }
  const handleCloseDialogNewPerson = () => {
    setPwaIDindx()
    setEditingIndex(null)
    setOpenDialogNewTest(false)
    setEditNamePerson(false)
    setIsMained(false)
  }
  //compare personData & mainPersonData
  const compareAndSendData = async () => {
    const itemsWithNotUndefined = mainpersonListData.filter(
      item => item !== undefined
    )

    // حذف آیتم‌هایی که changesField برابر 'o' هست
    const filteredItems = itemsWithNotUndefined.filter(
      item => item.changesField !== 'o'
    )

    // گرفتن فقط آیتم‌هایی با changesField = 'd' از filteredItems (اگر نیاز داری)
    const itemsWithD = filteredItems.filter(item => item.changesField === 'd')

    // ادغام با teachersList (که فکر کنم شامل داده‌های اصلی هست)
    const finalData = personListData.concat(itemsWithD)
    // مرتب‌سازی طبق اولویت: d > u > i
    const priority = { d: 0, u: 1, i: 2 }

    const datafinal = finalData.filter(item => item.changesField !== 'o')
    datafinal.sort(
      (a, b) => priority[a.changesField] - priority[b.changesField]
    )
    return datafinal
  }

  useEffect(() => {
    setMainPersonListData(mainpersonListData.filter(item => item !== undefined))
  }, [person, personListData])

  // روی faPen در صفحه  اصلی کلیک شود(همان مداد) این متد فراخوانی می شود
  /**
   * برای ویرایش اطلاعاتی که قبلا ذخیره شده اند از این تابع استفاده میشود.
   *
   * @async
   * @param {*} id
   * @returns {*}
   */
  const handleOpenEditDialog = id => {
    if (id) {
      masterID = id
      setLoading(true)
      setDeleteFileAttach([])
      fetch(
        `${BASE_URL}/GetPWA_Training_JobPositionDefinitionRow?PwaJobPositionDefinitionMasterId=${id}`
      )
        .then(response => response.json())
        .then(data => {
          setMinimumPointsRate(data.MinimumPointsRate)
          setSelectedCompanies([data.CompanyID])
          setPosType({
            value: data.PwaLtPositionTypeId,
            label: data.PositionType
          })
          setJobPos(data.JobPositionName)
          if (
            data &&
            data.ParentJobPositionDefinitionMasterId !== 0 &&
            data.parentJobPositionName
          ) {
            setPostUp({
              value: data.ParentJobPositionDefinitionMasterId,
              label02: data.parentJobPositionName,
              label: `${data.JobPositionDefinitionCode} _ ${data.parentJobPositionName}`
            })
          } else {
            setPostUp({
              value: null,
              label02: null,
              label: 'ندارد'
            })
          }
          if (
            data &&
            data.PwaDepartmentHierarchyId !== 0 &&
            data.DepartmentHierarchyName
          ) {
            setDepartment({
              value: data.PwaDepartmentHierarchyId,
              label02: data.DepartmentHierarchyName,
              label: `${data.DepartmentHierarchyCode} _ ${data.DepartmentHierarchyName}`
            })
          } else {
            setDepartment({
              value: null,
              label02: null,
              label: 'ندارد'
            })
          }
          setPostCode(data.JobPositionDefinitionCode)
          fetchPersonnelWithPagination(id, PageNum, PageSize)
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
  }
  useEffect(() => {
    fetchPersonnelWithPagination(id, PageNum, PageSize)
  }, [PageNum])
  useEffect(() => {
    setPersonnelListChange(prevList => {
      const changeMap = new Map()

      // 1. تغییرات کاربر به جز آیتم‌های جدید ("i") و حذف شده ("o")
      prevList.forEach(item => {
        if (item && item.changesField !== 'o') {
          const key =
            item.pwaJobPositionDefinitionDetailId === 0
              ? item.tempId
              : item.pwaJobPositionDefinitionDetailId
          changeMap.set(key, item)
        }
      })

      // 2. ساخت لیست نهایی با اولویت داده‌های تغییر یافته غیر "i" و "o"
      const finalList = personListData.map(item => {
        const key =
          item.pwaJobPositionDefinitionDetailId === 0
            ? item.tempId
            : item.pwaJobPositionDefinitionDetailId
        return changeMap.get(key) || item
      })

      // 3. آیتم‌های جدید با changesField === "i" که هنوز توی finalList نیستند
      const newItems = prevList.filter(
        item =>
          item &&
          item.changesField === 'i' &&
          // item.changesField === "d" &&  // فقط موارد جدید
          !finalList.some(
            existing =>
              (existing.pwaJobPositionDefinitionDetailId === 0
                ? existing.tempId
                : existing.pwaJobPositionDefinitionDetailId) ===
              (item.pwaJobPositionDefinitionDetailId === 0
                ? item.tempId
                : item.pwaJobPositionDefinitionDetailId)
          )
      )

      // 4. اضافه کردن آیتم‌های جدید به انتهای لیست
      const mergedList = [...finalList, ...newItems]

      // به‌روزرسانی لیست نمایش داده شده
      setPersonnelToRender(mergedList)

      return prevList
    })
  }, [personListData])

  const fetchPersonnelWithPagination = async (
    workShopMasterId,
    PageNum,
    PageSize,
    searchName = ''
  ) => {
    try {
      const response = await fetch(
        `${BASE_URL}/GetPWA_Training_JobPositionDefinitionDetailList?PwaJobPositionDefinitionMasterId=${workShopMasterId}&searchName=${searchName}&pageNumber=${PageNum}&pageSize=${PageSize}`
      )
      const data = await response.json()
      // const formatted = (data.PwaJobPositionDefinitionDetailList || []).map(
      const formatted = (data || []).map(elem => ({
        changesField: 'o',
        companyID: elem.CompanyID,
        description: elem.Description,
        employeeFullName: elem.EmployeeFullName,
        personnelCode: elem.PersonnelCode,
        positionCode: elem.PositionCode,
        positionName: elem.PositionName,
        pwaJobPositionDefinitionDetailId: elem.PwaJobPositionDefinitionDetailId,
        pwaJobPositionDefinitionMasterId: elem.PwaJobPositionDefinitionMasterId,
        isMain: elem.IsMain,
        startDate: elem.StartDate
          ? convertGregorianToJalaaliDateOnly(elem.StartDate)
          : '',
        finalstartDate: elem.StartDate,
        endDate: elem.EndDate
          ? convertGregorianToJalaaliDateOnly(elem.EndDate)
          : '',
        finalendDate: elem.EndDate
      }))
      setMainPersonListData(formatted)
      setPersonListData(formatted)

      setToltalPage(data[0].totalPages)
      // return formattedPersonnelList
    } catch (error) {
      // console.error('خطا در دریافت اطلاعات پرسنل:', error)
      return { data: [], totalCount: 0 }
    }
  }
  //sava and post
  /**
   * ارسال اطلاعات به سرور
   *
   * @async
   * @param {*} editcardItem  این متغیر برای مواقعی هست که اطلاعات قبلا در سرور بوده و الان ویرایش شده است
   * @variables {payload } موارد در این متغیر رذخیره خواهد شد و فرستاده خواهد شد به سرور
   * @returns {*}
   * validatios: فیلد های پست سازمانی - انتخاب یک شخص حتما باید تکمیل شده باشد
   * بعد از ذخیره موفق به صفحه اصلی بر خواهد گشت. history.push
   */
  const handleSubmitD = async editcardItem => {
    const finalDetailsData = await compareAndSendData()
    const finalPerChangeList = await compareAndSendDataPersoChange()

    if (jobPos === '' || jobPos === null) {
      showToast('warn', 'لطفا پست سازمانی را پر نمایید.')
      return
    }
    // else if (personListData.length === 0) {
    //   showToast('warn', 'حداقل یک شخص را وارد نمایید.')
    //   return
    // }
    else if (personnelToRender.length === 0) {
      showToast('warn', 'حداقل یک شخص را وارد نمایید.')
      return
    }
    if (department === '' || department === null) {
      showToast('warn', 'لطفا دپارتمان را انتخاب نمایید.')
      return
    }
    if (editcardItem.PwaJobPositionDefinitionMasterId > 0) {
      const payload = {
        pwaJobPositionDefinitionMasterIdField:
          editcardItem.PwaJobPositionDefinitionMasterId,
        parentJobPositionDefinitionMasterIdField: postUp?.value,
        pwaDepartmentHierarchyIdField: department.value,
        jobPositionNameField: jobPos,
        pwaLtPositionTypeIdField: posType?.value,
        userNameLastChangerField: UN,
        // minimumPointsRateField: minimumPointsRate,
        pwaJobPositionDefinitionDetailListEditField: finalPerChangeList.map(
          elem => {
            return {
              pwaJobPositionDefinitionDetailIdField:
                elem.pwaJobPositionDefinitionDetailId,
              pwaJobPositionDefinitionMasterIdField:
                elem.pwaJobPositionDefinitionMasterId,
              companyIDField: elem.companyID,
              personnelCodeField: elem.personnelCode,
              positionCodeField: elem.positionCode,
              descriptionField: elem.description,
              employeeFullNameField: elem.employeeFullName,
              startDateField: elem.finalstartDate,
              endDateField: elem.finalendDate,
              isMainField: elem.isMain,
              changeField: elem.changesField,
              userNameLastChangerField: UN
            }
          }
        )
      }

      try {
        const response = await fetch(
          `${BASE_URL}/UpdatePWA_Training_JobPositionDefinition`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          }
        )
        const data = await response.json()
        if (response.ok) {
          if (data.IsInsert === true) {
            setLoading(false)
            showToast('success', data.Note)
            if (onRefreshBranch) {
              onRefreshBranch() // 👈 اینجا باعث میشه که شاخه بروز بشه
            }
            idJob = 0
            // history.push({
            //   pathname: '/app/JobPositionDefinitionList',
            //   state: { message: data.Note, reLoadPage: true }
            // })
          } else {
            setLoading(false)
            showToast('error', data.Note)
            return
          }
        } else {
          // const errorData = await response.json();
          setLoading(false)
          showToast(
            'error',
            'در ارسال اطلاعات خطایی به وجود آمده است، لطفا دوباره امتحان کنید.'
          )
          return
        }
      } catch (error) {
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
        //console.error('Error fetching data:', error);
      }
    } else {
      try {
        setLoading(true)

        const payload = {
          pwaJobPositionDefinitionMasterIdField: 0,
          parentJobPositionDefinitionMasterIdField: postUp?.value,
          pwaDepartmentHierarchyIdField: department.value,
          companyIDField: companyIdTree,
          jobPositionDefinitionCodeField: postCode,
          jobPositionNameField: jobPos,
          pwaLtPositionTypeIdField: posType?.value,
          userNameLastChangerField: UN,
          pwaJobPositionDefinitionDetailListField: personnelListChange.map(
            elem => {
              return {
                pwaJobPositionDefinitionDetailIdField: 0,
                pwaJobPositionDefinitionMasterIdField: 0,
                companyIDField: elem.companyID,
                personnelCodeField: elem.personnelCode,
                positionCodeField: elem.positionCode,
                descriptionField: elem.description,
                employeeFullNameField: elem.employeeFullName,
                startDateField: elem.finalstartDate,
                endDateField: elem.finalendDate,
                userNameLastChangerField: UN,
                isMainField: elem.isMain
              }
            }
          )
        }
        const response = await fetch(
          `${BASE_URL}/PostPWA_Training_JobPositionDefinition`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          }
        )

        const data = await response.json()
        if (response.ok) {
          if (data.IsInsert === true) {
            setLoading(false)
            idJob = 0

            // history.push({
            //   pathname: '/app/JobPositionDefinitionList',
            //   state: { message: data.Note, reLoadPage: true }
            // })
            showToast('success', data.Note)
            // if (onSaveSuccess) {
            //   onSaveSuccess() // 👈 درخت رو رفرش می‌کنه
            // }
            if (onRefreshBranch) {
              onRefreshBranch() // 👈 اینجا باعث میشه که شاخه بروز بشه
            }
          } else {
            setLoading(false)
            showToast('error', data.Note)
            return
          }
        } else {
          // const errorData = await response.json();
          setLoading(false)
          showToast(
            'error',
            'در ارسال اطلاعات خطایی به وجود آمده است، لطفا مجددا موارد را چک کنید و ارسال نمایید.'
          )
        }
      } catch (error) {
        setLoading(false)
        showToast(
          'error',
          'متاسفانه مشکلی پیش آمده است، لطفا با پشتیبانی تماس بگیرید.'
        )
      }
    }
    setEdiatable(true)
    handleClose()
    setCardItem({})

    //setLoading(true)
  }
  /** با زدن دکمه انصراف به صفحه اصلی برمیگردد */
  const handleClose = () => {
    setCardItem({})
    setJobPos('')
    setIsMained(false)
    setPersonListData([])
    setMainPersonListData([])
    setPersonnelToRender([])
    setPersonnelListChange([])
    setDepartment({})
    setPosType()
    setPostUp({})
    setShowTableTestNum(false)
    findCOde()

    // let path = '/app/DetailsDepartmentDefinitionList'
    // const newTabs = tabs.filter(t => t.path !== path)
    // if (tabs.length === 1) return

    // setTabs(newTabs)
    // sessionStorage.setItem('tabs', JSON.stringify(newTabs))

    // if ('/app/DetailsDepartmentDefinitionList' === path && newTabs.length > 0) {
    //   // history.push(newTabs[newTabs.length - 1].path);
    // }
    // getEmplyeeFilterWithCompanies()
  }
  //date time fields
  //begin Time input
  const changeHandlerBeginDate = event => {
    if (!event) {
      // وقتی مقدار خالی شد، مقدارهای حالت خالی یا پیش‌فرض بگذار
      setBeginDate('')
      setFinalBeginDate('')
      return
    }
    const date = event.format()
    setBeginDate(date)
    setFinalBeginDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }

  //end Time input
  const changeHandleEndDate = event => {
    if (!event) {
      // وقتی مقدار خالی شد، مقدارهای حالت خالی یا پیش‌فرض بگذار
      setEndDate('')
      setFinalEndDate('')
      return
    }
    const date = event.format()
    setEndDate(date)
    setFinalEndDate(
      moment
        .from(digitsFaToEn(date), 'fa', 'YYYY/MM/DD')
        .locale('en')
        .format('YYYY-MM-DD')
    )
  }
  //تبدیل تاریخ میلادی به شمسی
  const convertGregorianToJalaaliDateOnly = gregorianDateString => {
    return moment(gregorianDateString).locale('fa').format('jYYYY/jMM/jDD') // فقط تاریخ شمسی بدون زمان
  }
  //choose from tommoroow
  const today = new Date()
  today.setDate(today.getDate())
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)

  //اگر تاریخ پایان گذشته از امروز بک قرمز بده
  const isDatePassed = jalaaliDateString => {
    if (!jalaaliDateString) return false

    const today = moment().locale('fa').startOf('day')
    const date = moment
      .from(digitsFaToEn(jalaaliDateString), 'fa', 'jYYYY/jMM/jDD')
      .startOf('day')

    return date.isBefore(today)
  }

  //ساخت جدول تست ها
  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14
    }
  }))

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    '&:nth-of-type(odd)': {
      backgroundColor: theme.palette.action.hover
    },
    // hide last border
    '&:last-child td, &:last-child th': {
      border: 0
    }
  }))

  //خالی کردن تمام ورودی ها اگر روی جدید زد
  useEffect(() => {
    if (idJob === 0) {
      setCardItem({})
      setJobPos('')
      setPersonListData([])
      setMainPersonListData([])
      setPersonnelToRender([])
      setPersonnelListChange([])
      setDepartment({})
      setPosType()
      setPostUp({})
      setPostCode('')
      findCOde()
    }
  }, [idJob])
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

      <Toast ref={myToast01} position='top-center' />

      <div
        className='col-12 card mb-4'
        style={{
          marginTop: '0px',
          position: 'fixed',
          width: '47vw',
          bottom: '20px',
          top: '267px',
          zIndex: '1',
          // height: '600px'
          height: '65.5vh'
        }}
      >
        <form>
          <div
            style={{
              marginBottom: '1rem'
              // padding: '0.5rem'
            }}
          >
            <ThemeProvider theme={theme}>
              <div
                className='col-12 col-lg-12 col-md-12 col-sm-12 flex gap-2 gap-xxl-2 gap-xl-2 gap-lg-2 gap-md-2 gap-sm-2'
                style={{
                  marginTop: '10px',
                  borderRadius: '6px',
                  color: 'rgba(0, 0, 0, 0.87)',
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '6px',
                  flexWrap: 'nowrap'
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    bottom: '0',
                    left: '0',
                    width: '80vw',
                    //  height: '590px',
                    height: '64vh',
                    backgroundColor: 'white',
                    // zIndex: 1300,
                    overflowY: 'auto'
                  }}
                >
                  <List
                    // sx={{
                    //   padding: '30px 140px',
                    //   '@media (max-width: 992px)': {
                    //     padding: '30px 20px'
                    //   },
                    //   '@media (max-width: 1200px)': {
                    //     padding: '30px 25px'
                    //   }
                    // }}
                    className='d-flex justify-content-start'
                  >
                    <div
                      className='d-flex row col-12'
                      style={{
                        // boxShadow: '0px 0px 5px gray',
                        padding: '20px 20px',
                        borderRadius: '5px'
                      }}
                    >
                      {/*   انتخاب شر */}
                      <div className='dropdown mb-sm-3 col-12 col-xxl-4 col-xl-6 col-lg-6 col-md-5 d-flex flex-column'>
                        <label
                          className='mb-2 form-label'
                          style={{ fontSize: '10.666px' }}
                        >
                          شرکت
                        </label>
                        <div
                          className='btn btn-secondary col-4 col-xl-10 form-control text-center'
                          style={{
                            // width: '230px',
                            boxSizing: 'border-box',
                            padding: '2px 5px',
                            position: 'relative',
                            fontSize: '11px',
                            height: '40px',
                            backgroundColor: '#e9ecef', // حالت غیرفعال
                            color: '#6c757d',
                            cursor: 'not-allowed',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <span
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {selectedCompanyName
                              ? selectedCompanyName.name
                              : 'شرکت نامشخص'}
                          </span>
                        </div>
                      </div>
                      {/*   کد پست سازمانی */}
                      <div
                        className='col-12 col-xxl-4 col-xl-4 col-lg-4 col-md-6 size rtl mb-2 mb-sm-3'
                        ref={selectRef}
                      >
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          کد پست سازمانی
                        </label>
                        <input
                          style={{
                            height: '36px',
                            fontSize: '10.666px'
                          }}
                          disabled={true}
                          className='form-control text-start'
                          type='text'
                          placeholder=''
                          value={postCode}
                        />
                      </div>
                      {/*  پست سازمانی */}
                      <div
                        className='col-12 col-xxl-4 col-xl-4 col-lg-4 col-md-6 size rtl mb-2 mb-sm-3'
                        ref={selectRef}
                      >
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          پست سازمانی
                        </label>
                        <input
                          style={{
                            height: '36px',
                            fontSize: '10.666px',
                            border: '1px solid #ff3c3c'
                          }}
                          disabled={!ediatable}
                          className='form-control text-start'
                          type='text'
                          placeholder='...'
                          value={jobPos}
                          onChange={e => setJobPos(e.target.value)}
                        />
                      </div>
                      {/*  پست سازمانی بالاسری */}
                      <div className='col-11 col-xxl-5 col-xl-5 col-lg-5 col-md-10 size rtl mb-2'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          پست سازمانی بالاسری
                        </label>
                        <AsyncPaginate
                          menuPortalTarget={null}
                          key={`postUp-${postUp?.value || 'empty'}-${jobPos}`}
                          value={postUp?.label ? postUp : null}
                          isLoading={isDataLoading}
                          loadOptions={loadPostUp}
                          onChange={selected => {
                            if (selected) {
                              setPostUp({
                                value: selected.value,
                                label: selected.label,
                                lebel02: selected.lebel02
                                // companyId: selected.companyId,
                                // positionCode: selected.positionCode,
                                // positionName: selected.positionName
                              })
                            } else {
                              setPostUp(null)
                            }
                          }}
                          onInputChange={inputValue => {
                            setText02(inputValue)
                            return inputValue
                          }}
                          placeholder='...'
                          isClearable={true}
                          additional={{
                            page: 0 // شروع از صفحه ۱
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
                      </div>
                      {/* <div
                                className='col-12 col-xxl-2 col-xl-3 col-lg-3 col-md-4 size rtl mb-2 mb-sm-3'
                                ref={selectRef}
                              >
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  حداقل نمره ارزیابی
                                </label>
                                <input
                                  style={{
                                    height: '36px',
                                    fontSize: '10.666px'
                                  }}
                                  disabled={!ediatable}
                                  className='form-control text-start'
                                  type='text'
                                  placeholder=''
                                  value={minimumPointsRate || '0'}
                                  onChange={e => {
                                    const onlyNums = e.target.value.replace(
                                      /[^0-9.]/g,
                                      ''
                                    )
                                    setMinimumPointsRate(
                                      onlyNums === '' ? '0' : onlyNums
                                    )
                                  }}
                                />
                              </div> */}
                      {/* <div className='dropdown mb-sm-3 col-12 col-xxl-4 col-xl-4 col-lg-4 col-md-5 d-flex flex-column me-1'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          انتخاب شرکت
                        </label>
                        <button
                          // isDisabled={!ediatable}
                          // disabled={!ediatable}
                          className='btn btn-primary col-4 col-xl-8 form-control text-center dropdown-toggle'
                          type='button'
                          id='dropdownMenuButton'
                          data-bs-toggle='dropdown'
                          aria-expanded='false'
                          style={{
                            width: '250px',
                            boxSizing: 'border-box',
                            padding: '2px 10px',
                            position: 'relative',
                            fontSize: '11px',
                            height: '40px'
                          }}
                        >
                          <div
                            style={{
                              // width: '94%',
                              whiteSpace: 'wrap',
                              overflow: 'hidden',
                              overflowX: 'hidden',
                              // overflowY:'scroll',
                              boxSizing: 'border-box',
                              padding: '2px 2px'
                            }}
                          >
                            {selectedCompanies.length > 0
                              ? selectedCompanies.map((id, idx) => {
                                  const company = companies.find(
                                    c => c.id === id
                                  )
                                  return (
                                    <span
                                      key={idx}
                                      style={{ marginRight: '5px' }}
                                    >
                                      {company ? `${company.name}` : 'نامشخص'}
                                    </span>
                                  )
                                })
                              : '...'}
                          </div>
                        </button>
                        <ul
                          className='dropdown-menu col-11 col-xl-11 col-lg-11 col-md-11 px-1 mt-1'
                          aria-labelledby='dropdownMenuButton'
                          onClick={e => e.stopPropagation()}
                          // style={{
                          //   visibility: !ediatable  ? "hidden" : "visible",
                          // }}
                        >
                          {companies.map(company => (
                            <li key={company.id}>
                              <div className='form-check'>
                                <input
                                  className='form-check-input'
                                  type='checkbox'
                                  value={company.id}
                                  id={`companyCheckbox-${company.id}`}
                                  onChange={handleCheckboxChangeD}
                                  checked={selectedCompanies.includes(
                                    company.id
                                  )}
                                />
                                <label
                                  className='form-check-label'
                                  style={{ fontSize: '12.5px' }}
                                  htmlFor={`companyCheckbox-${company.id}`}
                                >
                                  {company.name}
                                </label>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div> */}
                      {/*  انتخاب دپارتمان */}
                      <div className='col-11 col-xxl-5 col-xl-5 col-lg-5 col-md-10 size rtl mb-2'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          انتخاب دپارتمان
                        </label>
                        <AsyncPaginate
                          menuPortalTarget={null}
                          key={`department-${
                            department?.value || 'empty'
                          }-${jobPos}`}
                          value={department?.label ? department : null}
                          isLoading={isDataLoading}
                          loadOptions={loadDepartment}
                          onChange={selected => {
                            if (selected) {
                              setDepartment({
                                value: selected.value,
                                label: selected.label,
                                lebel02: selected.lebel02
                                // companyId: selected.companyId,
                                // positionCode: selected.positionCode,
                                // positionName: selected.positionName
                              })
                            } else {
                              setDepartment(null)
                            }
                          }}
                          onInputChange={inputValue => {
                            setText02(inputValue)
                            return inputValue
                          }}
                          placeholder='...'
                          isClearable={true}
                          additional={{
                            page: 0 // شروع از صفحه ۱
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
                              fontSize: '10.666px',
                              border: '1px solid #ff3c3c'
                            }),
                            option: provided => ({
                              ...provided,
                              fontSize: '12px'
                            })
                          }}
                        />
                      </div>
                      <div className='col-11 col-xxl-5 col-xl-5 col-lg-5 col-md-10 size rtl mb-2'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          انتخاب نوع پست سازمانی
                        </label>
                        <AsyncPaginate
                          menuPortalTarget={null}
                          key={`posType-${posType?.value || 'empty'}-${jobPos}`}
                          value={posType?.label ? posType : null}
                          isLoading={isDataLoading}
                          loadOptions={loadposType}
                          onChange={selected => {
                            if (selected) {
                              setPosType({
                                value: selected.value,
                                label: selected.label,
                                lebel02: selected.lebel02
                                // companyId: selected.companyId,
                                // positionCode: selected.positionCode,
                                // positionName: selected.positionName
                              })
                            } else {
                              setPosType(null)
                            }
                          }}
                          onInputChange={inputValue => {
                            setText02(inputValue)
                            return inputValue
                          }}
                          placeholder='...'
                          isClearable={true}
                          additional={{
                            page: 0 // شروع از صفحه ۱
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
                      </div>
                      {/*  افزودن شخص' */}
                      <div className='flex row col-12 mt-3'>
                        <Stack spacing={2} direction='row'>
                          <Tooltip
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  width: '80px',
                                  fontSize: '13.5px',
                                  padding: '5px 5px',
                                  textAlign: 'center'
                                }
                              }
                            }}
                            title=' افزودن شخص'
                            arrow
                          >
                            <Button
                              isDisabled={!ediatable}
                              // disabled={!ediatable}
                              variant='contained'
                              onClick={handleOpenDialogNewPerson}
                              style={{
                                fontSize: '12px',
                                backgroundColor: '#3FA796'
                              }}
                            >
                              <FontAwesomeIcon
                                icon={faPlus}
                                style={{
                                  fontSize: '17px',
                                  color: 'white',
                                  cursor: 'pointer',
                                  transition: 'all 500ms linear'
                                }}
                              />
                            </Button>
                          </Tooltip>
                        </Stack>
                        {/* <Dialog
                          open={openDialogNewTest}
                          onClose={handleCloseDialogNewPerson}
                          maxWidth='xs'
                          fullWidth
                          className='flex col-12'
                          keepMounted
                        > */}
                        {openDialogNewTest && (
                          <div
                            style={{
                              position: 'fixed',
                              top: '50px',
                              left: '0',
                              width: '100vw',
                              height: '100vh',
                              backgroundColor: 'rgba(0,0,0,0.5)',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              zIndex: '1000'
                            }}
                            onClick={handleCloseDialogNewPerson}
                          >
                            <div
                              className='d-flex flex-column col-12 justify-content-center align-items-center'
                              onClick={e => e.stopPropagation()} // جلوگیری از بسته شدن مودال وقتی داخلش کلیک کنیم
                              style={{
                                backgroundColor: 'white',
                                padding: '20px',
                                borderRadius: '4px',
                                width: '450px',
                                maxHeight: '700px',
                                boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                paddingTop: '0px'
                              }}
                            >
                              <DialogTitle sx={{ textAlign: 'center' }}>
                                تکمیل اطلاعات
                              </DialogTitle>
                              <DialogContent className='d-flex flex-column col-12 justify-content-center align-items-center'>
                                {/* محتوای فرم یا هر چیز دیگه‌ای */}
                                <div className='d-flex flex-column col-12 justify-content-center align-items-center pb-1'>
                                  <div className='col-11 col-xxl-12 col-xl-12 col-lg-10 col-md-10 size rtl mb-2'>
                                    <label
                                      className='mb-2 form-label '
                                      style={{ fontSize: '10.666px' }}
                                    >
                                      نام شخص
                                    </label>
                                    <AsyncPaginate
                                      menuPortalTarget={null}
                                      key={`person-${
                                        person?.value || 'empty'
                                      }-${jobPos}`}
                                      // value={person?.label ? person : null}
                                      value={person}
                                      isLoading={isDataLoading}
                                      loadOptions={loadTestNum}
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
                                              flex: 3
                                            }}
                                          >
                                            {e.label}
                                          </div>
                                          <div
                                            style={{
                                              textAlign: 'right',
                                              flex: 2
                                            }}
                                          >
                                            {e.value !== 0 ? e.value : null}
                                          </div>
                                        </div>
                                      )}
                                      isDisabled={editNamePerson}
                                      onChange={selected => {
                                        if (selected) {
                                          setPerson({
                                            value: selected.value,
                                            label: selected.label,
                                            companyId: selected.companyId,
                                            positionCode: selected.positionCode,
                                            positionName: selected.positionName,
                                            personelCode: selected.personnelCode
                                          })
                                        } else {
                                          setPerson(null)
                                        }
                                      }}
                                      onInputChange={inputValue => {
                                        setText01(inputValue)
                                        return inputValue
                                      }}
                                      placeholder='...'
                                      isClearable={true}
                                      additional={{
                                        page: 0 // شروع از صفحه ۱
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
                                          fontSize: '10.666px',
                                          border: '1px solid #ff3c3c'
                                        }),
                                        option: provided => ({
                                          ...provided,
                                          fontSize: '12px'
                                        })
                                      }}
                                    />
                                  </div>
                                  {/* تاریخ شروع موثر */}
                                  <div className='d-flex flex-column col-11 col-xxl-12 col-xl-12 col-lg-10 col-md-10 size rtl mb-2 mb-sm-3'>
                                    <label
                                      className='mb-2 form-label '
                                      style={{ fontSize: '10.666px' }}
                                    >
                                      تاریخ شروع موثر
                                    </label>
                                    <DatePicker
                                      style={{
                                        height: '36px',
                                        fontSize: '11.666px',
                                        border: '1px solid #ff3c3c'
                                      }}
                                      calendar={persian}
                                      locale={persian_fa}
                                      name='dats'
                                      onChange={changeHandlerBeginDate}
                                      inputClass='form-control text-start '
                                      value={
                                        finalBeginDate === '' ? '' : beginDate
                                      }
                                      onOpenPickNewDate={false}
                                      // minDate={today}
                                    ></DatePicker>
                                  </div>
                                  {/*  تاریخ پایان موثر */}
                                  <div className='d-flex flex-column col-12 col-xxl-12 col-xl-12 col-lg-10 col-md-10 size rtl mb-2 mb-sm-3'>
                                    <label
                                      className='mb-2 form-label '
                                      style={{ fontSize: '10.666px' }}
                                    >
                                      تاریخ پایان موثر
                                    </label>
                                    <DatePicker
                                      style={{
                                        height: '36px',
                                        fontSize: '11.666px'
                                      }}
                                      className='col-3'
                                      calendar={persian}
                                      locale={persian_fa}
                                      name='dats'
                                      onChange={changeHandleEndDate}
                                      value={finalEndDate === '' ? '' : endDate}
                                      inputClass='col-2 form-control text-start '
                                      //highlightToday={false}
                                      minDate={tomorrow}
                                      onOpenPickNewDate={false}
                                    ></DatePicker>
                                  </div>
                                  {/* اصلی */}
                                  <div className='col-11 col-xxl-12 col-xl-12 col-lg-10 col-md-10 size rtl'>
                                    <DialogContent
                                      style={{
                                        textAlign: 'right',
                                        padding: '0px'
                                      }}
                                      className='d-flex justify-content-start'
                                    >
                                      <FormControlLabel
                                        style={{
                                          margin: '0px'
                                        }}
                                        control={
                                          <Checkbox
                                            style={{
                                              width: '24px',
                                              marginLeft: '4px'
                                            }}
                                            checked={isMained}
                                            onChange={e =>
                                              setIsMained(e.target.checked)
                                            }
                                            color='primary'
                                          />
                                        }
                                        label='اصلی'
                                        sx={{
                                          '& .MuiFormControlLabel-label': {
                                            fontSize: '10.666px'
                                          }
                                        }}
                                      />
                                    </DialogContent>
                                  </div>
                                  {/*  شرح */}
                                  <div className='col-11 col-xxl-12 col-xl-12 col-lg-10 col-md-10 size rtl'>
                                    <label
                                      className='mb-2 form-label '
                                      style={{ fontSize: '10.666px' }}
                                    >
                                      شرح
                                    </label>
                                    <textarea
                                      className='col-xxl-4 col-xl-12 col-md-12 size rtl form-control'
                                      // disabled={!ediatable}
                                      placeholder='شرح'
                                      style={{
                                        resize: 'none',
                                        padding: '5px',
                                        fontSize: '10.666px',
                                        height: '150px'
                                      }}
                                      value={note}
                                      onChange={e => setNote(e.target.value)}
                                    ></textarea>
                                  </div>
                                </div>
                              </DialogContent>
                              <DialogActions className='d-flex flex-row col-12 justify-content-end align-items-center mb-2'>
                                <Button
                                  onClick={handleSaveNewPerson}
                                  color='primary'
                                  variant='contained'
                                  style={{
                                    fontSize: '12px',
                                    marginLeft: '8px'
                                  }}
                                >
                                  تایید
                                </Button>
                                <Button
                                  onClick={handleCloseDialogNewPerson}
                                  color='primary'
                                  style={{
                                    fontSize: '12px',
                                    background: 'rgb(255, 91, 92)',
                                    marginLeft: '5px',
                                    color: 'white'
                                  }}
                                >
                                  بستن
                                </Button>
                              </DialogActions>
                              {/* </Dialog> */}
                            </div>
                          </div>
                        )}
                      </div>
                      {/* نمایش جدول */}
                      {(showTableTestNum ||
                        (Array.isArray(personnelToRender) &&
                          personnelToRender.length > 0)) && (
                        <>
                          {/* <Divider /> */}
                          <List
                            sx={{
                              padding: '30px 20px',
                              '@media (max-width: 992px)': {
                                padding: '30px 20px'
                              },
                              '@media (max-width: 1200px)': {
                                padding: '30px 25px'
                              }
                            }}
                            className='d-flex justify-content-start'
                          >
                            <TableContainer component={Paper}>
                              <Table
                                sx={{ minWidth: 700 }}
                                aria-label='customized table'
                              >
                                <TableHead>
                                  <TableRow>
                                    <StyledTableCell
                                      align='right'
                                      sx={{
                                        backgroundColor: '#f6d8ff !important',
                                        color: '#000000 !important'
                                      }}
                                    >
                                      <div
                                        className='col-12 col-lg-1 col-md-1 col-sm-1 mb-1'
                                        style={{
                                          display: 'flex',
                                          alignItems: 'flex-start',
                                          justifyContent: 'flex-start',
                                          gap: '10px'
                                        }}
                                      ></div>
                                    </StyledTableCell>
                                    <StyledTableCell
                                      className='col-3'
                                      sx={{
                                        textAlign: 'right',
                                        fontSize: '12px',
                                        backgroundColor: '#f6d8ff !important',
                                        color: '#000000 !important'
                                      }}
                                    >
                                      نام شخص
                                    </StyledTableCell>
                                    <StyledTableCell
                                      className='col-2'
                                      sx={{
                                        textAlign: 'right',
                                        fontSize: '12px',
                                        backgroundColor: '#f6d8ff !important',
                                        color: '#000000 !important'
                                      }}
                                    >
                                      تاریخ شروع موثر
                                    </StyledTableCell>
                                    <StyledTableCell
                                      className='col-2'
                                      sx={{
                                        textAlign: 'right',
                                        fontSize: '12px',
                                        backgroundColor: '#f6d8ff !important',
                                        color: '#000000 !important'
                                      }}
                                    >
                                      تاریخ پایان موثر
                                    </StyledTableCell>
                                    <StyledTableCell
                                      className='col-4'
                                      sx={{
                                        textAlign: 'right',
                                        fontSize: '12px',
                                        backgroundColor: '#f6d8ff !important',
                                        color: '#000000 !important'
                                      }}
                                    >
                                      شرح
                                    </StyledTableCell>
                                    <StyledTableCell
                                      className='col-1'
                                      sx={{
                                        textAlign: 'right',
                                        fontSize: '12px',
                                        backgroundColor: '#f6d8ff !important',
                                        color: '#000000 !important'
                                      }}
                                    >
                                      اصلی
                                    </StyledTableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {/* {personnelToRender.map(
                                            (tn, index) => (
                                              if (
                                                !tn ||
                                                tn.changesField === 'd'
                                              ) {
                                                return null // اصلاً این آیتم رندر نمیشه
                                              }
                                              const isEditing =
                                                editIndexFapen === idx
                                                return ( */}
                                  {personnelToRender.map((tn, index) => {
                                    if (!tn || tn.changesField === 'd') {
                                      return null // این آیتم رندر نمیشه
                                    }

                                    const isEditing = editIndexFapen === index

                                    return (
                                      <StyledTableRow
                                        key={index}
                                        sx={{
                                          // #ffcccc
                                          backgroundColor: isDatePassed(
                                            tn.endDate
                                          )
                                            ? '#ffb3b3'
                                            : 'inherit' // قرمز روشن اگر گذشته بود
                                        }}
                                      >
                                        <StyledTableCell align='right'>
                                          <div
                                            className='col-12 col-lg-1 col-md-1 col-sm-1 mb-1'
                                            style={{
                                              display: 'flex',
                                              alignItems: 'flex-start',
                                              justifyContent: 'flex-start',
                                              gap: '10px'
                                            }}
                                          >
                                            <FontAwesomeIcon
                                              icon={faPen}
                                              onClick={() => {
                                                if (!ediatable) {
                                                  showToast(
                                                    'warn',
                                                    'متاسفانه قابل ویرایش نمی باشد.'
                                                  )
                                                  return
                                                } else {
                                                  handleEditPerson(index)
                                                }
                                              }}
                                              style={{
                                                fontSize: '17px',
                                                color: 'rgb(177 94 255)',
                                                cursor: 'pointer',
                                                transition: 'all 500ms linear'
                                              }}
                                              className='iconHover'
                                            />
                                            <FontAwesomeIcon
                                              icon={faTrashCan}
                                              onClick={() => {
                                                if (!ediatable) {
                                                  showToast(
                                                    'warn',
                                                    'متاسفانه قابل حذف نمی باشد.'
                                                  )
                                                  return
                                                } else {
                                                  handleDeletePerson(index)
                                                }
                                              }}
                                              style={{
                                                fontSize: '17px',
                                                color: 'rgb(244 0 255)',
                                                cursor: 'pointer',
                                                transition: 'all 500ms linear'
                                              }}
                                              className='iconHover'
                                            />
                                          </div>
                                        </StyledTableCell>
                                        <StyledTableCell
                                          component='th'
                                          scope='row'
                                          sx={{
                                            textAlign: 'right'
                                          }}
                                          style={{
                                            textAlign: 'right',
                                            fontSize: '12px'
                                          }}
                                        >
                                          {tn.employeeFullName}
                                        </StyledTableCell>
                                        <StyledTableCell
                                          component='th'
                                          scope='row'
                                          sx={{
                                            textAlign: 'right'
                                          }}
                                          style={{
                                            textAlign: 'right',
                                            fontSize: '12px'
                                          }}
                                        >
                                          {tn.startDate}
                                        </StyledTableCell>
                                        <StyledTableCell
                                          component='th'
                                          scope='row'
                                          sx={{
                                            textAlign: 'right'
                                          }}
                                          style={{
                                            textAlign: 'right',
                                            fontSize: '12px'
                                          }}
                                        >
                                          {tn.endDate}
                                        </StyledTableCell>
                                        <StyledTableCell
                                          component='th'
                                          scope='row'
                                          sx={{
                                            textAlign: 'right'
                                          }}
                                          style={{
                                            textAlign: 'right',
                                            fontSize: '12px'
                                          }}
                                        >
                                          {tn.description}
                                        </StyledTableCell>
                                        <StyledTableCell align='right'>
                                          {tn.isMain ? 'بله' : 'خیر'}
                                        </StyledTableCell>
                                      </StyledTableRow>
                                    )
                                  })}
                                </TableBody>
                              </Table>
                              <div className='col-12 col-lg-12 col-md-12 col-sm-12 d-flex justify-content-center mt-4'>
                                <Stack spacing={2}>
                                  <Pagination
                                    count={ToltalPage}
                                    page={PageNum}
                                    onChange={(event, value) =>
                                      setPageNum(value)
                                    }
                                    showFirstButton
                                    showLastButton
                                  />
                                </Stack>
                              </div>
                            </TableContainer>
                          </List>
                        </>
                      )}
                      <div className='d-flex justify-content-end align-items-end col-12 col-xxl-12 col-xl-12 col-lg-3 col-md-4 size rtl ms-2'>
                        <div className='col-md-3 mb-1 d-flex justify-content-end '>
                          <button
                            type='button'
                            className='btn btn-md btn-primary '
                            color='inherit'
                            onClick={e => {
                              e.preventDefault()
                              handleSubmitD(cardItem)
                            }}
                            style={{ height: '36px', fontSize: '12px' }}
                          >
                            ذخیره
                          </button>
                          {/* <button
                            type='button'
                            className='btn btn-md btn-danger mx-2'
                            onClick={() => {
                              handleClose()
                              // history.push('/app/JobPositionDefinitionList')
                            }}
                            style={{ height: '36px', fontSize: '12px' }}
                          >
                            انصراف
                          </button> */}
                        </div>
                      </div>
                    </div>
                    {/* <Divider /> */}
                  </List>
                </div>
              </div>
            </ThemeProvider>
          </div>
        </form>
      </div>
    </>
  )
}
export default DetailsJobPositionDefinitionList
