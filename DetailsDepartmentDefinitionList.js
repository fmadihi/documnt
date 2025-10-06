import { useState, useEffect, useRef, useContext } from 'react'
import { theme } from '../theme'
import { ThemeProvider } from '@mui/material'
import { AsyncPaginate } from 'react-select-async-paginate'
import BASE_URL from '../../login/api/baseUrl'
import * as React from 'react'
import List from '@mui/material/List'
import '../assets/css/style.css'
import '../assets/css/toast.css'
import { Toast } from 'primereact/toast'
import 'primereact/resources/themes/saga-green/theme.css'
import 'primereact/resources/primereact.min.css'
import 'primeicons/primeicons.css'
import Backdrop from '@mui/material/Backdrop'
import CircularProgress from '@mui/material/CircularProgress'
import DatePicker from 'react-multi-date-picker'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import moment from 'jalali-moment'
import { digitsFaToEn } from '@persian-tools/persian-tools'

const CI = sessionStorage.getItem('companyId')
const UN = sessionStorage.getItem('userNamePWA')
const userName = localStorage.getItem('name')

const DetailsDepartmentDefinitionList = ({
  idJobDepartment,
  idCompanyDepartment,
  onRefreshBranchDepartment
}) => {
  const [loading, setLoading] = useState()
  const [text02, setText02] = useState('')
  const [locationD, setLocationD] = useState('')
  const [cardItem, setCardItem] = useState({})
  const [selectedCompanies, setSelectedCompanies] = useState([])
  const selectRef = useRef()
  const [deleteFileAttach, setDeleteFileAttach] = useState([])
  const [ediatable, setEdiatable] = useState(true)
  const [department, setDepartment] = useState({})
  const [departmentManager, setDepartmentManager] = useState({})
  const [showTableTestNum, setShowTableTestNum] = useState(false)
  const [isDataLoading, setIsDataLoading] = useState(false)
  const [postCode, setPostCode] = useState('')
  const [departmentName, setDepartmentName] = useState('')
  const [beginDate, setBeginDate] = useState('')
  const [finalBeginDate, setFinalBeginDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [finalEndDate, setFinalEndDate] = useState('')
  const [departmentType, setDepartmentType] = useState()
  // const id = location.state?.id;
  const [departmentOptions, setDepartmentOptions] = useState([])

  // console.log('Location state:', location.state);

  const companyIdTree = idCompanyDepartment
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
  const id = idJobDepartment
  useEffect(() => {
    handleOpenEditDialog(id)
  }, [id])
  // useEffect(() => {
  //   if (!id) {
  //     findCOde()
  //   }
  // }, [])
  async function findCOde () {
    fetch(`${BASE_URL}/CalculationCodeDepartmentHierarchy`)
      .then(response => response.json())
      .then(data => {
        // setPostCode(data)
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
  //department
  let trainingCodeAbortController02 = useRef(null)

  //reload data when scroll in lookup
  const loadDepartment = async (inputValue, loadedOptions, { page = 0 }) => {
    if (id) {
      masterID = id
    }
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_DepartmentHierarchyLookUpWithCompanyID?CompanyID=${companyIdTree}&PwaDepartmentHierarchyId=${masterID}&searchName=${inputValue}&pageNumber=${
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

  let trainingCodeAbortController03 = useRef(null)

  const loadDepartmentType = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    if (id) {
      masterID = id
    }
    const pageSize = 10 // یا هر عددی مناسب هست

    const url = `${BASE_URL}/GetPWA_Training_LtDepartmentTypeList?searchName=${inputValue}&pageNumber=${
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
        value: item.PwaLtDepartmentTypeId,
        // label: item.JobPositionName
        label: `${item.DepartmentType}`,
        lebel02: item.DepartmentType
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
  let trainingCodeAbortController04 = useRef(null)

  const loadDepartmentManager = async (
    inputValue,
    loadedOptions,
    { page = 0 }
  ) => {
    if (id) {
      masterID = id
    }

    const pageSize = 10 // یا هر عددی مناسب هست
    const url = `${BASE_URL}/GetEmployeeFilterWithCompanyIDLookup?CompanyID=${companyIdTree}&searchName=${inputValue}&pageNumber=${
      page + 1
    }&pageSize=${pageSize}`

    // لغو درخواست قبلی (در صورت وجود)
    if (trainingCodeAbortController04.current) {
      trainingCodeAbortController04.current.abort()
    }

    // ایجاد کنترلر جدید
    trainingCodeAbortController04.current = new AbortController()
    const { signal } = trainingCodeAbortController04.current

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
        label: `${item.PersonnelName}`,
        lebel02: item.DepartmentType,
        companyId: item.CompanyID,
        personnelSSN: item.PersonnelSSN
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
        `${BASE_URL}/GetPWA_Training_DepartmentHierarchyRow?PwaDepartmentHierarchyId=${id}`
      )
        .then(response => response.json())
        .then(data => {
          //   setMinimumPointsRate(data.MinimumPointsRate)
          
          setSelectedCompanies([data.CompanyID])
          setLocationD(data.JobPositionName)
          const startDate = data.StartDate
            ? convertGregorianToJalaaliDateOnly(data.StartDate)
            : ''
          setBeginDate(startDate)
          setFinalBeginDate(data.StartDate)

          const endDate = data.EndDate
            ? convertGregorianToJalaaliDateOnly(data.EndDate)
            : ''
          setEndDate(endDate)
          setFinalEndDate(data.EndDate)
          setDepartmentType({
            value: data.PwaLtDepartmentTypeId,
            label: data.DepartmentType
          })
          if (data && data.ParentDepartmentHierarchyId !== 0) {
            setDepartment({
              value: data.ParentDepartmentHierarchyId,
              label02: data.parentDepartmentHierarchyName,
              label: `${data.parentDepartmentHierarchyCode} _ ${data.parentDepartmentHierarchyName}`
            })
          } else {
            setDepartment({
              value: null,
              label02: null,
              label: 'ندارد'
            })
          }

          if (data && data.PersonnelCodeManeger > -1) {
            setDepartmentManager({
              value: data.PersonnelCodeManeger,
              label: data.EmployeeManegerFullName
            })
          } else {
            setDepartmentManager({
              value: null,
              label02: null,
              label: 'ندارد'
            })
          }

          //   setDepartment({
          //     value: data.ParentDepartmentHierarchyId,
          //     label02: data.parentDepartmentHierarchyName,
          //     label: `${data.parentDepartmentHierarchyCode} _ ${data.parentDepartmentHierarchyName}`
          //   })
          setDepartmentName(data.DepartmentHierarchyName)
          setLocationD(data.PhysicalLocation)
          // setPostUp({
          //   value:data.ParentPwaJobPositionDefinitionMasterId,
          //   label02:data.parentJobPositionName,
          //   label:`${data.parentJobPositionName} _ ${data.parentCodePwaJobPositionDefinition}`,

          // })
          setPostCode(data.DepartmentHierarchyCode)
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
console.log(departmentManager)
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
    var begin, end

    if (departmentName === '' || departmentName === null) {
      showToast('warn', 'لطفا نام دپارتمان را پر نمایید.')
      return
    } else if (finalBeginDate === '') {
      showToast('warn', 'تاریخ شروع را انتخاب نمایید.')
      return
    } else if (endDate) {
      begin = moment.from(digitsFaToEn(beginDate), 'fa', 'jYYYY/jMM/jDD')
      end = moment.from(digitsFaToEn(endDate), 'fa', 'jYYYY/jMM/jDD')
      if (end.isBefore(begin)) {
        showToast('warn', 'تاریخ پایان اشتباه وارد شده است.')
        return
      }
    }
    else if(postCode ===''){
      showToast('warn','کد دپارتمان را وارد نمایید.')
        return
    }
    if (editcardItem.PwaDepartmentHierarchyId > 0) {
      const payload = {
        pwaDepartmentHierarchyIdField: editcardItem.PwaDepartmentHierarchyId,
        companyIDField: companyIdTree,
        departmentHierarchyCodeField: postCode,
        departmentHierarchyNameField: departmentName,
        parentDepartmentHierarchyIdField:
          department && department.value ? department.value : 0,
        physicalLocationField: locationD,
        startDateField: finalBeginDate,
        endDateField: finalEndDate,
        pwaLtDepartmentTypeIdField: departmentType?.value,
        userNameLastChangerField: UN,
        personnelCodeManegerField: departmentManager.value
      }

      try {
        const response = await fetch(
          `${BASE_URL}/UpdatePWA_Training_DepartmentHierarchy`,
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
            // showToast01("success", data.Note);
            showToast('success', data.Note)
            setDepartmentOptions([])
            if (onRefreshBranchDepartment) {
              onRefreshBranchDepartment() // 👈 اینجا باعث میشه که شاخه بروز بشه
            }
            idJobDepartment = 0
            setDepartment({})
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
          pwaDepartmentHierarchyIdField: 0,
          companyIDField: companyIdTree,
          departmentHierarchyCodeField: postCode,
          departmentHierarchyNameField: departmentName,
          parentDepartmentHierarchyIdField:
            department && department.value ? department.value : 0,
          physicalLocationField: locationD,
          startDateField: finalBeginDate,
          endDateField: finalEndDate,
          pwaLtDepartmentTypeIdField: departmentType?.value,
          userNameLastChangerField: UN,
          personnelCodeManegerField: departmentManager.value
        }
        const response = await fetch(
          `${BASE_URL}/PostPWA_Training_DepartmentHierarchy`,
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
            if (onRefreshBranchDepartment) {
              onRefreshBranchDepartment() // 👈 اینجا باعث میشه که شاخه بروز بشه
            }
            idJobDepartment = 0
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
    // findCOde()
    //setLoading(true)
  }

  /** با زدن دکمه انصراف به صفحه اصلی برمیگردد */
  const handleClose = () => {
    setCardItem({})
    setLocationD('')
    setDepartment({})
    setDepartmentName('')
    setPostCode('')
    setBeginDate('')
    setEndDate('')
    setFinalBeginDate('')
    setDepartmentType()
    setFinalEndDate('')
    setShowTableTestNum(false)
    setDepartmentOptions([])
    setDepartmentManager({})
    // findCOde()
  }
  //خالی کردن تمام ورودی ها اگر روی جدید زد
  useEffect(() => {
    if (idJobDepartment === 0) {
      setCardItem({})
      setLocationD('')
      setDepartment({})
      setDepartmentName('')
      setPostCode('')
      setBeginDate('')
      setEndDate('')
      setDepartmentType()
      setFinalBeginDate('')
      setFinalEndDate('')
      setPostCode('')
      setDepartmentOptions([])
      setDepartmentManager({})
      // findCOde()
    }
  }, [idJobDepartment])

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
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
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
          height: '600px'
        }}
      >
        <form>
          <div
            style={{
              marginBottom: '1rem'
              // padding: '0.5rem',
              // border:'1px solid red'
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
                  // border:'1px solid blue'
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    top: '0',
                    left: '0',
                    width: '80vw',
                    height: '590px',
                    backgroundColor: 'white',
                    // zIndex: 1300,
                    overflowY: 'auto'
                  }}
                >
                  <List className='d-flex justify-content-start'>
                    <div
                      className='d-flex row col-12'
                      style={{
                        padding: '20px 20px',
                        borderRadius: '5px'
                      }}
                    >
                      {/*   انتخاب شرکت */}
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
                      {/*  کد دپارتمان */}
                      <div
                        className='col-12 col-xxl-4 col-xl-4 col-lg-4 col-md-6 size rtl mb-2 mb-sm-3'
                        ref={selectRef}
                      >
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          کد دپارتمان
                        </label>
                        <input
                          style={{
                            height: '36px',
                            fontSize: '10.666px',
                            border: '1px solid #ff3c3c'
                          }}
                          // disabled={true}
                          className='form-control text-start'
                          type='text'
                          placeholder=''
                          value={postCode}
                          onChange={e => setPostCode(e.target.value)}
                        />
                      </div>
                      {/* نام دپارتمان */}
                      <div
                        className='col-12 col-xxl-4 col-xl-4 col-lg-4 col-md-6 size rtl mb-2 mb-sm-3'
                        ref={selectRef}
                      >
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          نام دپارتمان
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
                          value={departmentName}
                          onChange={e => setDepartmentName(e.target.value)}
                        />
                      </div>
                      {/* <div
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
                                    fontSize: '10.666px',border:'1px solid #ff3c3c'
                                  }}
                                  disabled={!ediatable}
                                  className='form-control text-start'
                                  type='text'
                                  placeholder='...'
                                  value={jobPos}
                                  onChange={e => setLocation(e.target.value)}
                                />
                              </div> */}
                      {/* <div className='col-11 col-xxl-4 col-xl-4 col-lg-4 col-md-10 size rtl mb-2'>
                                <label
                                  className='mb-2 form-label '
                                  style={{ fontSize: '10.666px' }}
                                >
                                  دپارتمان بالاسری
                                </label>
                                <AsyncPaginate
                                  menuPortalTarget={null}
                                  key={`postUp-${postUp?.value || 'empty'}-${
                                    filterTestNum.length
                                  }`}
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
                              </div> */}
                      {/* انتخاب دپارتمان بالاسری */}
                      <div className='col-11 col-xxl-5 col-xl-5 col-lg-5 col-md-10 size rtl mb-2'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          انتخاب دپارتمان بالاسری
                        </label>
                        <AsyncPaginate
                          menuPortalTarget={null}
                          key={`department-${
                            department?.value || 'empty'
                          } - ${departmentName}`}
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
                              fontSize: '10.666px'
                            }),
                            option: provided => ({
                              ...provided,
                              fontSize: '12px'
                            })
                          }}
                        />
                      </div>
                      {/* موقعیت مکانی */}
                      <div
                        className='col-12 col-xxl-5 col-xl-5 col-lg-5 col-md-6 size rtl mb-2 mb-sm-3'
                        ref={selectRef}
                      >
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          موقعیت مکانی
                        </label>
                        <input
                          style={{
                            height: '36px',
                            fontSize: '10.666px'
                          }}
                          disabled={!ediatable}
                          className='form-control text-start'
                          type='text'
                          placeholder='...'
                          value={locationD}
                          onChange={e => setLocationD(e.target.value)}
                        />
                      </div>
                      {/* تاریخ شروع موثر */}
                      <div className='d-flex flex-column col-11 col-xxl-4 col-xl-4 col-lg-4 col-md-10 size rtl mb-2 mb-sm-3'>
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
                          value={finalBeginDate === '' ? '' : beginDate}
                          onOpenPickNewDate={false}
                          // minDate={tomorrow}
                        ></DatePicker>
                      </div>
                      {/* تاریخ پایان موثر */}
                      <div className='d-flex flex-column col-12 col-xxl-4 col-xl-4 col-lg-4 col-md-10 size rtl mb-2 mb-sm-3'>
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
                          onOpenPickNewDate={false}
                          calendarPosition='bottom-right'
                        ></DatePicker>
                      </div>
                      {/* نوع دپاراتمان */}
                      <div className='col-11 col-xxl-5 col-xl-5 col-lg-5 col-md-10 size rtl mb-2'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          انتخاب نوع دپارتمان
                        </label>
                        <AsyncPaginate
                          menuPortalTarget={null}
                          key={`departmentType-${
                            departmentType?.value || 'empty'
                          }-${departmentName}`}
                          value={departmentType?.label ? departmentType : null}
                          isLoading={isDataLoading}
                          loadOptions={loadDepartmentType}
                          onChange={selected => {
                            if (selected) {
                              setDepartmentType({
                                value: selected.value,
                                label: selected.label,
                                lebel02: selected.lebel02
                                // companyId: selected.companyId,
                                // positionCode: selected.positionCode,
                                // positionName: selected.positionName
                              })
                            } else {
                              setDepartmentType(null)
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
                      {/* مدیر دپارتمان */}
                      <div className='col-11 col-xxl-5 col-xl-5 col-lg-5 col-md-10 size rtl mb-2'>
                        <label
                          className='mb-2 form-label '
                          style={{ fontSize: '10.666px' }}
                        >
                          مدیر دپارتمان
                        </label>
                        <AsyncPaginate
                          menuPortalTarget={null}
                          key={`departmentManager-${
                            departmentManager?.value || 'empty'
                          }-${departmentName}`}
                          value={
                            departmentManager?.label ? departmentManager : null
                          }
                          isLoading={isDataLoading}
                          loadOptions={loadDepartmentManager}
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
                                  flex: 1.5
                                }}
                              >
                                {e.value}
                              </div>
                            </div>
                          )}
                          onChange={selected => {
                            if (selected) {
                              setDepartmentManager({
                                value: selected.value,
                                label: selected.label,
                                personnelSSN: selected.PersonnelSSN
                                // lebel02: selected.lebel02
                                // companyId: selected.companyId,
                              })
                            } else {
                              setDepartmentManager(null)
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
                      {/* تایید - انصراف */}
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
                              history.push('/app/JobPositionDefinitionList')
                            }}
                            style={{ height: '36px', fontSize: '12px' }}
                          >
                            انصراف
                          </button> */}
                        </div>
                      </div>
                    </div>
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
export default DetailsDepartmentDefinitionList
