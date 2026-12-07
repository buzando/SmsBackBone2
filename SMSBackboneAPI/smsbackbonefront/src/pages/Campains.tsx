import React, { useState, useEffect, useRef, useMemo, type CSSProperties } from 'react';
import {
  Typography,
  Divider,
  Grid,
  Paper,
  Box,
  IconButton,
  TextField,
  InputAdornment,
  Select,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  RadioGroup,
  Checkbox,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  FormControl,
  FormControlLabel,
  SelectChangeEvent,
  Switch,
  Radio,
  FormGroup,
  Popover
} from "@mui/material";
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import axios from "../components/commons/AxiosInstance";
import AddIcon from '@mui/icons-material/Add';
import seachicon from '../assets/icon-lupa.svg'
import Iconseachred from "../assets/Iconseachred.svg";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import welcome from '../assets/icon-welcome.svg'
import PushPinIcon from "@mui/icons-material/PushPin";
import iconplus from "../assets/Icon-plus.svg";
import IconArrowDown1 from "../assets/IconArrowDown1.svg";
import SpinnerTop from "../assets/SpinnerTop.svg";
import BoxEmpty from '../assets/Nousers.svg';
import SpinnerBottom from "../assets/SpinnerBottom.svg";
import CloseIcon from '@mui/icons-material/Close';
import IconCloseModal from "../assets/IconCloseModal.svg";
import IconCheckedCircle1 from "../assets/IconCheckedCircle1.svg";
import IconCheckedCircle2 from "../assets/IconCheckedCircle2.svg";
import IconCheckedCircle3 from "../assets/IconCheckedCircle3.svg";
import IconTache from "../assets/icon-close.svg";
import OnboardLupaIcon from '../assets/OnboardLupaIcon.svg';
import iconclose from "../assets/icon-close.svg";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import CheckIcon from '@mui/icons-material/Check';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import DynamicCampaignText from '../components/commons/DynamicCampaignText'
import IconTrash from "../assets/IconTrash.svg";
import IconCirclePlus from "../assets/IconCirclePlus.svg";
import IconCloudError from '../assets/IconCloudError.svg'
import CloudCheckedIcon from '../assets/CloudCheckedIcon.svg'
import UpCloudIcon from '../assets/UpCloudIcon.svg'
import SecondaryButton from '../components/commons/SecondaryButton'
import MainModal from '../components/commons/MainModal';
import { Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material"
import CustomDateTimePicker from '../components/commons/DatePickerOneDate';
import TemplateViewer from '../components/commons/TemplateViewer'
import smsico from '../assets/Icon-sms.svg'
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import MainButton from '../components/commons/MainButton'
import infoicon from '../assets/Icon-info.svg'
import infoiconerror from '../assets/Icon-infoerror.svg'
import ModalError from "../components/commons/ModalError"
import Thrashicon from '../assets/Icon-trash-Card.svg'
import boxopen from '../assets/NoResultados.svg';
import * as XLSX from 'xlsx';
import RemoveIcon from "@mui/icons-material/Remove";
import IconPlus2 from '../assets/IconPlus2.svg';
import { useNavigate, useLocation } from 'react-router-dom';
import ArrowBackIosNewIcon from '../assets/icon-punta-flecha-bottom.svg';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult
} from 'react-beautiful-dnd';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import RestoreIcon from "@mui/icons-material/Restore";
import { Tooltip } from "@mui/material";
import { hasAssignedPermission, ROLE_PERMISSION_CODES } from './permisions';
import IconSMS from '../assets/IconSMS.svg';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, Tooltip as RechartsTooltip } from "recharts";
import { scaleLinear } from "d3-scale";
import DropZone from '../components/commons/DropZone';
import { Tabs, Tab } from '@mui/material';
import MapChart from "../components/commons/Map";
import { Menu, MenuItem } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteIcon from '@mui/icons-material/Delete';
import Chipbar from '../components/commons/ChipBar'
import IconCheckBox1 from "../assets/IconCheckBox1.svg";
import IconCheckBox2 from "../assets/IconCheckBox2.svg";
import DynamicCampaignEditText from '../components/commons/DynamicCampaignEditText';
import { getSelectedRoom, getSelectedRoomId, SelectedRoom } from "../utils/roomHelper";
import { Joyride, EVENTS, STATUS, type EventData, type Step } from 'react-joyride';
import { joyrideBaseStyles } from '../components/commons/CSS/joyrideBaseStyles';
import { purple, red } from '@mui/material/colors';
import { removeAccents } from '../utils/textsanitizier';
import CheckboxSelect from "../assets/CheckboxSelect.svg";
import CheckboxDefault from "../assets/CheckboxDefault.svg";
import InfoWitheIcon from "../assets/InfoWitheIcon.svg";
import OpenUserGuideIcon from "../assets/OpenUserGuideIcon.svg";
import CloseUserGuide from "../assets/CloseUserGuide.svg";
import CircleCheckIcon from "../assets/CircleCheckIcon.svg";
import '../components/commons/CSS/Templates.css';
interface Horario {
  titulo: string;
  start: Date | null;
  end: Date | null;
  operationMode?: number; // 1 o 2
  order?: number;
}

export interface Template {
  id: number;
  name: string;
  message: string;
  creationDate: string; // DateTime en C# es string en JS/TS
  idRoom: number;
  concatenated: boolean;
  specialCharacters: boolean;

}

export interface BlackList {
  id: number;
  name: string;
  creationDate: string;
  expirationDate: string;
  quantity: number;
}
export interface CampaignFullResponse {
  id: number;
  name: string;
  message?: string;
  useTemplate: boolean;
  templateId?: number;
  autoStart: boolean;
  flashMessage: boolean;
  customANI: boolean;
  recycleRecords: boolean;
  numberType: number;
  createdDate: string;
  startDate: string;
  numeroActual: number;
  numeroInicial: number;
  respondedRecords: number;
  outOfScheduleRecords: number;
  blockedRecords: number;
  recycleCount: number;
  receptionRate: number;
  inProcessCount: number;
  deliveredCount: number;
  notDeliveredCount: number;
  notSentCount: number;
  failedCount: number;
  exceptionCount: number;
  noReceptionRate: number;
  waitRate: number;
  deliveryFailRate: number;
  rejectionRate: number;
  noSendRate: number;
  exceptionRate: number;
  schedules: CampaignScheduleDto[];
  recycleSetting?: CampaignRecycleSettingDto;
  contacts?: CampaignContactDto[];
  saveAsTemplate: boolean;
  templateName: String;
  campaignContactScheduleSendDTO?: CampaignContactScheduleSendDTO[];
  isPinned: boolean;
  showSchedules: boolean;
  showTestSend: boolean;
  showRecordsManager: boolean;
  showCharts: boolean;
}

export interface CampaignContactScheduleSendDTO {
  id: number;
  campaignId: number;
  contactId: number;
  scheduleId: number;
  sentAt?: string;
  status: string;
  responseMessage?: string;
  state: string;
}

export interface CampaignScheduleDto {
  startDateTime: string;
  endDateTime: string;
  operationMode?: number;
  order: number;
}

export interface DuplicateHorario {
  start: Date | null;
  end: Date | null;
  operationMode: number; // 1 = normal, 2 = reciclado
};


export interface CampaignRecycleSettingDto {
  typeOfRecords?: string;
  includeNotContacted: boolean;
  numberOfRecycles: number;
}

export interface CampaignContactDto {
  phoneNumber: string;
  dato?: string;
  datoId?: string;
  misc01?: string;
  misc02?: string;
}

const Campains: React.FC = () => {
  const canCreateDeleteCampaigns = hasAssignedPermission(ROLE_PERMISSION_CODES.CAMPAIGNS_CREATE_DELETE);
  const canStartStopCampaigns = hasAssignedPermission(ROLE_PERMISSION_CODES.CAMPAIGNS_START_STOP);
  const canDuplicateCampaigns = hasAssignedPermission(ROLE_PERMISSION_CODES.CAMPAIGNS_DUPLICATE);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | undefined>(undefined);
  const [campaignName, setCampaignName] = useState('');
  const [Serchterm, setSerchterm] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState(false);
  const [tipoMensaje, setTipoMensaje] = useState<'escrito' | 'plantilla'>('escrito');
  const [mensajeAceptado, setMensajeAceptado] = useState(false);
  const [mensajeTexto, setMensajeTexto] = useState('');
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [tipoNumero, setTipoNumero] = useState('corto');
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [aniEnabled, setAniEnabled] = useState(false);
  const [recycleEnabled, setRecycleEnabled] = useState(false);
  const [recycleType, setRecycleType] = useState('todos'); // 'todos' o 'rechazados'
  const [includeUncontacted, setIncludeUncontacted] = useState(false);
  const [recycleCount, setRecycleCount] = useState(1);
  const [blacklistEnabled, setBlacklistEnabled] = useState(false);
  const [blackLists, setBlackLists] = useState<BlackList[]>([]);
  const [searchTermBlacklist, setSearchTermBlacklist] = useState('');
  const [selectedAni, setSelectedAni] = useState('');
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const [messageChipBar, setMessageChipBar] = useState("");
  const [TitleErrorModal, setTitleErrorModal] = useState('');
  const [MessageErrorModal, setMessageErrorModal] = useState('');
  const [currentHorarioIndex, setCurrentHorarioIndex] = useState<number | null>(null);
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignFullResponse | null>(null);
  const [mostrarValidacionCP, setMostrarValidacionCP] = useState(false);
  const [tooltipContent, setTooltipContent] = useState("");
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuIndex, setMenuIndex] = useState<number | null>(null);
  const [editActiveStep, setEditActiveStep] = useState<number>(0);
  const [openEditCampaignModal, setOpenEditCampaignModal] = useState(false);
  const [editCampaignName, setEditCampaignName] = useState('');
  const [editHorarios, setEditHorarios] = useState<Horario[]>([]);
  const [campaignToEdit, setCampaignToEdit] = useState<CampaignFullResponse | null>(null);
  const [editAutoStart, setEditAutoStart] = useState(false);
  const [selectPostalCode, setSelectPostalCode] = useState("");
  const [editVariables, setEditVariables] = useState<string[]>([]);
  const [EditMensaje, setEditMensaje] = useState<string>('');
  const [editGuardarComoPlantilla, setEditGuardarComoPlantilla] = useState(false);
  const [editTemplateName, setEditTemplateName] = useState<string>('');
  const [editIsLongNumber, setEditIsLongNumber] = useState(false);
  const [editCustomAni, setEditCustomAni] = useState(false);
  const [editAniValue, setEditAniValue] = useState('');
  const [editReciclar, setEditReciclar] = useState(false);
  const [editFlash, setEditFlash] = useState(false);
  const [editUsarListaNegra, setEditUsarListaNegra] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [campaignFilter, setCampaignFilter] = useState<'todas' | 'encendidas' | 'detenidas'>('todas');
  const [elapsedTime, setElapsedTime] = useState('');
  const [openDuplicateModal, setOpenDuplicateModal] = useState(false);
  const [duplicateName, setDuplicateName] = useState('');
  const [duplicateAutoStart, setDuplicateAutoStart] = useState(false);
  const [showUserGuide, setShowUserGuide] = useState(false);
  const [editSelectedBlackListIds, setEditSelectedBlackListIds] = useState<number[]>([]);
  const [showCampaignDemo, setShowCampaignDemo] = useState(false);
  const [duplicateHorarios, setDuplicateHorarios] = useState<DuplicateHorario[]>([
    {
      start: null,
      end: null,
      operationMode: 1
    }
  ]); const [shouldConcatenate, setShouldConcatenate] = useState(true);
  const [shouldShortenUrls, setShouldShortenUrls] = useState(false);
  const [saveAsTemplate, setSaveAsTemplate] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [sinCodigoPostal, setSinCodigoPostal] = useState(false);
  const [stateRespondedCounts, setStateRespondedCounts] = useState<{ stateName: string; messages: number }[]>([]);
  const [showChipBarAdd, setShowChipBarAdd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingPage, setLoadingPage] = useState(false);
  const [selectedCampaignId, setSelectedCampaignId] = useState<number | null>(null);
  const [allowConcatenation, setAllowConcatenation] = useState(false);
  const [allowSpecialCharacters, setAllowSpecialCharacters] = useState(false);
  const [autoStart, setAutoStart] = useState(false);
  const [sampleData, setSampleData] = useState<Record<string, string>>({});
  const [openPicker, setOpenPicker] = useState<{
    open: boolean;
    index: number;
    field: 'start' | 'end' | '';
  }>({
    open: false,
    index: 0,
    field: '',
  });


  const [pinnedCampaignId, setPinnedCampaignId] = useState<number | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<SelectedRoom | null>(getSelectedRoom());
  const [runCampaignTour, setRunCampaignTour] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const requestedCampaignId = useMemo(() => {
    const state = location.state as { selectedCampaignId?: number | string } | null;

    const queryId = new URLSearchParams(location.search).get("campaignId");
    const storageId = localStorage.getItem("campaignToOpenId");

    const rawId =
      state?.selectedCampaignId ??
      queryId ??
      storageId;

    const id = Number(rawId);

    return Number.isFinite(id) && id > 0 ? id : null;
  }, [location.state, location.search]);

  const joyrideTextStyle: CSSProperties = {
    textAlign: 'left',
    font: 'normal normal normal 14px/20px Poppins',
    letterSpacing: '0px',
    color: '#574B4F',
    opacity: 1,
  };

  const joyrideActionButtonStyle: CSSProperties = {
    textAlign: 'center',
    font: 'normal normal 600 14px/54px Poppins',
    letterSpacing: '1.12px',
    color: '#833A53',
    textTransform: 'uppercase',
    opacity: 1,
    backgroundColor: 'transparent',
    border: 'none',
    boxShadow: 'none',
    padding: '0 16px',
  };

  const joyrideTitle = (title: string, count: string) => (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <Typography
        sx={{
          textAlign: 'left',
          font: 'normal normal 500 14px/20px Poppins',
          letterSpacing: '0px',
          color: '#574B4F',
          opacity: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          textAlign: 'right',
          font: 'normal normal normal 14px/20px Poppins',
          letterSpacing: '0px',
          color: '#9B9295',
          opacity: 1,
        }}
      >
        {count}
      </Typography>
    </Box>
  );

  const campaignTourSteps: Step[] = [
    {
      target: '.tour-campaign-actions',
      title: joyrideTitle('Acciones sobre campañas', '1/2'),
      skipBeacon: true,
      placement: 'right',
      styles: {
        tooltip: {
          width: '327px',
          height: '336px',
        },
        buttonPrimary: {
          backgroundColor: '#FFFFFF',
          border: '1px solid #D9D9D9',
          borderRadius: '50%',

          width: '40px',
          height: '40px',

          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',

          color: '#7A6F73',
          fontSize: '24px',
        },
      },
      content: (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
          }}
        >
          <Box sx={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <AddIcon
              sx={{
                width: '24px',
                height: '24px',
                color: '#9B9295',
                mt: '2px',
              }}
            />

            <Typography sx={joyrideTextStyle}>
              Pulsa el botón “+” para configurar<br />
              una nueva campaña de SMS<br />
              desde cero.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Box
              component="img"
              src={OnboardLupaIcon}
              alt="Buscar"
              sx={{
                width: '24px',
                height: '24px',
                mt: '2px',
              }}
            />

            <Typography sx={joyrideTextStyle}>
              Cuando cuentes con recursos,<br />
              podrás buscar un elemento en<br />
              específico.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <Box
              component="img"
              src={ArrowBackIosNewIcon}
              sx={{
                width: '24px',
                height: '24px',
                transform: 'rotate(180deg)',
              }}>
            </Box>
            <Typography sx={joyrideTextStyle}>
              Usa el selector de status para<br />
              encontrar rápidamente campañas<br />
              encendidas o detenidas.
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      target: '.tour-campaign-results',
      title: joyrideTitle('Visualiza tus resultados', '2/2'),
      placement: 'right',
      styles: {
        tooltip: {
          width: '297px',
          height: '214px',
        },
        buttonPrimary: joyrideActionButtonStyle,
      },
      content: (
        <Typography sx={joyrideTextStyle}>
          Aquí aparecerán todas tus<br />
          campañas. Cuando crees la<br />
          primera podrás revisar su estado y<br />
          métricas en el lado derecho de este<br />
          panel.
        </Typography>
      ),
    },
  ];

  const handleCampaignJoyrideEvent = async (data: EventData) => {
    const { status, type } = data;

    if (
      type === EVENTS.TOUR_END ||
      status === STATUS.FINISHED ||
      status === STATUS.SKIPPED
    ) {
      const usuario = localStorage.getItem("userData");

      if (usuario) {
        try {
          const obj = JSON.parse(usuario);

          await axios.post(
            `${import.meta.env.VITE_API_COMPLETE_ONBOARDING}`,
            {
              idUser: obj.id ?? obj.Id,
              onboardingName: "campaigns",
            }
          );
        } catch (error) {
          console.error("Error al guardar onboarding de campañas", error);
        }
      }

      setRunCampaignTour(false);
    }
  };
  const handleDemoComplete = async () => {
    setShowUserGuide(true);
    const usuario = localStorage.getItem("userData");

    if (usuario) {
      try {
        const obj = JSON.parse(usuario);

        await axios.post(
          `${import.meta.env.VITE_API_COMPLETE_ONBOARDING}`,
          {
            idUser: obj.id ?? obj.Id,
            onboardingName: "campaignDemo",
          }
        );
      } catch (error) {
        console.error("Error al guardar onboarding de campañas", error);
      }
    }

    setRunCampaignTour(false);

  };
  useEffect(() => {
    const validateCampaignOnboarding = async () => {
      const usuario = localStorage.getItem("userData");

      if (!usuario) return;
      if (loadingPage) return;

      try {
        const obj = JSON.parse(usuario);

        const response = await axios.get(
          `${import.meta.env.VITE_API_GET_ONBOARDING_STATUS}`,
          {
            params: {
              idUser: obj.id ?? obj.Id,
              onboardingName: "campaigns",
            },
          }
        );

        const isComplete = response.data?.completed;

        if (isComplete) return;

        const timer = setTimeout(() => {
          const actionsReady = document.querySelector('.tour-campaign-actions');
          const resultsReady = document.querySelector('.tour-campaign-results');

          if (actionsReady && resultsReady) {
            setRunCampaignTour(true);
          }
        }, 500);

        return () => clearTimeout(timer);
      } catch (error) {
        console.error("Error al validar onboarding de campañas", error);

        const timer = setTimeout(() => {
          const actionsReady = document.querySelector('.tour-campaign-actions');
          const resultsReady = document.querySelector('.tour-campaign-results');

          if (actionsReady && resultsReady) {
            setRunCampaignTour(true);
          }
        }, 500);

        return () => clearTimeout(timer);
      }
    };

    validateCampaignOnboarding();
  }, [loadingPage]);

  const validateCampaignDemo = async () => {
    const usuario = localStorage.getItem("userData");

    if (!usuario) return;
    if (loadingPage) return;

    try {
      const obj = JSON.parse(usuario);

      const response = await axios.get(
        `${import.meta.env.VITE_API_GET_ONBOARDING_STATUS}`,
        {
          params: {
            idUser: obj.id ?? obj.Id,
            onboardingName: "campaignDemo",
          },
        }
      );

      const isComplete = response.data?.completed;

      setShowCampaignDemo(isComplete);


    } catch (error) {
      console.error("Error al validar onboarding de campañas", error);
    }
  };


  const handleChangeHorario = (
    index: number,
    date: Date,
    campo: 'start' | 'end'
  ) => {
    setHorarios((prev) =>
      prev.map((h, i) => (i === index ? { ...h, [campo]: date } : h))
    );
  };



  useEffect(() => {
    const syncRoom = () => {
      setSelectedRoom(getSelectedRoom());
    };

    syncRoom();

    window.addEventListener("storageUpdate", syncRoom);

    return () => {
      window.removeEventListener("storageUpdate", syncRoom);
    };
  }, []);

  const handleOpenEditCampaignModal = (campaign: CampaignFullResponse) => {
    if (!canCreateDeleteCampaigns) return;
    setSelectedCampaign(campaign);

    setEditCampaignName(campaign.name);
    setEditMensaje(campaign.message ?? '');

    setEditAutoStart(campaign.autoStart ?? false);

    setEditHorarios(
      campaign.schedules.map((s, index) => ({
        titulo: `Horario ${index + 1}`,
        start: new Date(s.startDateTime),
        end: new Date(s.endDateTime),
        operationMode: s.operationMode ?? 1,
        order: s.order
      }))
    );

    setEditIsLongNumber(campaign.numberType === 2);
    setEditCustomAni(campaign.customANI);
    setEditAniValue('');
    setEditReciclar(campaign.recycleRecords);
    setEditFlash(campaign.flashMessage || false);

    const listaIds = (campaign as any).blacklistIds as number[] | undefined;

    if (listaIds && listaIds.length > 0) {
      setEditUsarListaNegra(true);
      setEditSelectedBlackListIds(listaIds);
    } else {
      setEditUsarListaNegra(false);
      setEditSelectedBlackListIds([]);
    }

    const tieneDato = (campaign.contacts ?? []).some(c => !!c.dato);
    const tieneID = (campaign.contacts ?? []).some(c => !!c.datoId);
    const vars: string[] = [];
    if (tieneDato) vars.push("Dato");
    if (tieneID) vars.push("ID");
    setEditVariables(vars);

    setOpenEditCampaignModal(true);
    setEditActiveStep(-1);
  };




  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, index: number) => {
    setAnchorEl(event.currentTarget);
    setMenuIndex(index);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMenuIndex(null);
  };

  const [estadisticasCarga, setEstadisticasCarga] = useState<{
    registrosCargados: number;
    registrosFallidos: number;
    telefonosCargados: number;
    telefonosFallidos: number;
    codigosPostalesCargados: number;
    codigosPostalesFallidos: number;
    cpColumn?: string | null;

  } | null>(null);
  const sessionIdRef = useRef<string | null>(null);
  const dataCountry = [
    { id: "01", state: "Aguascalientes", value: 10 },
    { id: "02", state: "Baja California", value: 20 },
    { id: "03", state: "Baja California Sur", value: 30 },
    { id: "04", state: "Campeche", value: 40 },
    { id: "05", state: "Coahuila", value: 50 }
  ];

  const registros = [
    { tipo: "Respondidos", total: 4, porcentaje: "4%" },
    { tipo: "Fuera de horario", total: 4, porcentaje: "4%" },
    { tipo: "Bloqueados", total: 4, porcentaje: "4%" }
  ];



  const mensajesIndicadores = [
    ["Mensajes entregados de forma correcta."],
    ["Mensaje no entregado.", "Esta condición se presenta cuando se ha vencido el tiempo de entrega asignado."],
    ["Mensaje en espera.", "El mensaje ha sido aceptado por la red destino, pero el usuario tiene apagado su teléfono."],
    ["Mensaje fallido.", "La red destino ha enviado el mensaje al usuario, pero el usuario ha rechazado su entrega."],
    ["Mensaje rechazado.", "Esta condición se presenta cuando la red destino rechaza el mensaje."],
    ["Mensaje no enviado.", "No hubo un carrier disponible para enviarlo.", "No se consumieron créditos."],
    ["Excepción no controlada en el sistema.", "No se consumieron créditos."]
  ];

  const data = [
    { name: "Recibidos", value: 90, color: "#A17EFF" },
    { name: "No recibidos", value: 10, color: "#F6B960" },
    { name: "En espera", value: 90, color: "#5EBBFF" },
    { name: "Entrega-falla", value: 90, color: "#FF88BB" },
    { name: "Rechazados", value: 90, color: "#F6B960" },
    { name: "No enviados", value: 90, color: "#A6A6A6" },
    { name: "Excepciones", value: 90, color: "#7DD584" }
  ];
  const aniOptions = [
    { value: "", label: "Seleccionar" },
    { value: "rotativo", label: "Rotativo" },
    { value: "rotativo_regionalizado", label: "Rotativo Regionalizado" }
  ];
  const filteredBlackLists = blackLists.filter((item) =>
    item.name.toLowerCase().includes(searchTermBlacklist.toLowerCase())
  );

  const fetchTemplates = async (roomId?: number | null) => {
    const salaId = roomId ?? selectedRoom?.id;
    if (!salaId) {
      setTemplates([]);
      return;
    }

    try {
      setLoadingTemplates(true);
      const requestUrl = `${import.meta.env.VITE_API_GET_GETTEMPLATESBYROOM}${salaId}`;
      const response = await axios.get(requestUrl);
      setTemplates(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingTemplates(false);
    }
  };

  const fetchBlackLists = async (roomId?: number | null) => {
    const salaId = roomId ?? selectedRoom?.id;
    if (!salaId) {
      setBlackLists([]);
      return;
    }

    try {
      const requestUrl = `${import.meta.env.VITE_API_GET_BLACKLIST}${salaId}`;
      const response = await axios.get(requestUrl);
      if (response.status === 200) {
        setBlackLists(response.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (!selectedRoom?.id) return;

    fetchCampaigns(selectedRoom.id);
    fetchTemplates(selectedRoom.id);
    fetchBlackLists(selectedRoom.id);
  }, [selectedRoom?.id]);

  const validatePhone = (value: string) => {
    const phoneRegex = /^\d{10,12}$/; // Acepta entre 10 y 12 dígitos
    return phoneRegex.test(value);
  };


  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setPhone(value);
    setError(!validatePhone(value)); // Actualiza error según la validación
  };

  const handleSearch2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value.toLowerCase();
    setSerchterm(value); // Actualiza el estado de búsqueda

    //ToDo: buscador campañas
  };

  const [checkedTelefonos, setCheckedTelefonos] = useState<string[]>([]);
  const [selectedTab, setSelectedTab] = useState<'telefonos' | 'variables'>('telefonos');
  const [postCargaActiva, setPostCargaActiva] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [openInfoModal, setOpenInfoModal] = useState(false);

  const [isRunning, setIsRunning] = useState(true);

  const [infoChecks, setInfoChecks] = useState<Record<string, boolean>>({
    "Horarios": true,
    "Prueba de envío de mensaje": true,
    "Registros": true,
    "Mapa de concentración de mensajes": true,
    "Resultados de envío por día": true,
  });

  const [selectedTelefonos, setSelectedTelefonos] = useState<string[]>([]);
  const [selectedVariables, setSelectedVariables] = useState<string[]>([]);

  const [openCreateCampaignModal, setOpenCreateCampaignModal] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(-1);

  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [calendarAnchor, setCalendarAnchor] = useState<null | HTMLElement>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarTarget, setCalendarTarget] = useState<"start" | "end" | null>(null);
  const [calendarInitialDate, setCalendarInitialDate] = useState<Date | null>(null);
  const handleManageFile = (file: File) => {
    if (archivoBloqueado) return;
    const isValid = file.name.endsWith('.xlsx');

    if (!isValid) {
      setUploadedFile(null);
      setFileError(true);
      setFileSuccess(false);
      return;
    }

    setFileError(false);
    setFileSuccess(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const wb = XLSX.read(data, { type: 'array' });
      setWorkbook(wb);
      setSheetNames(wb.SheetNames);
      setSelectedSheet(''); // 👈 dejar vacío para que no seleccione nada automáticamente
      setExcelData([]);
      setColumns([]);
    };
    reader.readAsArrayBuffer(file);

    const readerB64 = new FileReader();
    readerB64.onloadend = () => {
      const base64 = (readerB64.result as string).split(',')[1];
      setBase64File(base64);
      setUploadedFileBase64(base64);
    };
    readerB64.readAsDataURL(file);
  };



  const [telefonos, setTelefonos] = useState<string[]>([]);
  const [variables, setVariables] = useState<string[]>([]);

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState(false);
  const [fileSuccess, setFileSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedSheet, setSelectedSheet] = useState('');
  const [sheetNames, setSheetNames] = useState<string[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [selectedDatoCol, setSelectedDatoCol] = useState('');
  const [selectedTelefonoCol, setSelectedTelefonoCol] = useState('');
  const [omitHeaders, setOmitHeaders] = useState(false);
  const [workbook, setWorkbook] = useState<any>(null);
  const [excelData, setExcelData] = useState<any[][]>([]);
  const [base64File, setBase64File] = useState('');
  const [uploadedFileBase64, setUploadedFileBase64] = useState('');
  const [dragColumns, setDragColumns] = useState<string[]>([]);
  const [selectedBlackListIds, setSelectedBlackListIds] = useState<number[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignFullResponse[]>([]);
  const [campaignToDelete, setCampaignToDelete] = useState<CampaignFullResponse | null>(null);
  const [stateMessageCounts, setStateMessageCounts] = useState<{ stateName: string; messages: number }[]>([]);
  const pinnedKey = (roomId: number) => `o2c_pinnedCampaignIds_${roomId}`;
  const archivoBloqueado =
    uploadedFile !== null ||
    uploadedFileBase64 !== "" ||
    fileSuccess ||
    postCargaActiva ||
    estadisticasCarga !== null;
  const bloquearCambioArchivo =
    uploadedFile !== null ||
    uploadedFileBase64 !== "" ||
    fileSuccess ||
    postCargaActiva ||
    estadisticasCarga !== null;
  const [pinnedCampaignIds, setPinnedCampaignIds] = useState<number[]>([]);

  const orderedCampaigns = useMemo(() => {
    if (!campaigns?.length) return [];
    if (!pinnedCampaignIds.length) return campaigns;

    const pinned = pinnedCampaignIds
      .map(id => campaigns.find(c => c.id === id))
      .filter(Boolean) as typeof campaigns;

    const rest = campaigns.filter(c => !pinnedCampaignIds.includes(c.id));
    return [...pinned, ...rest];
  }, [campaigns, pinnedCampaignIds]);



  const handleAgregarHorarioEditar = () => {
    setEditHorarios(prev => [
      ...prev,
      {
        titulo: `Horario ${prev.length + 1}`,
        start: new Date(),
        end: new Date(),
        operationMode: 1,
        order: prev.length + 1
      }
    ]);
  };

  const handleStartDateChangeEditar = (index: number, newStart: Date) => {
    setEditHorarios(prev =>
      prev.map((h, i) => i === index ? { ...h, start: newStart } : h)
    );
  };

  const handleEndDateChangeEditar = (index: number, newEnd: Date) => {
    setEditHorarios(prev =>
      prev.map((h, i) => i === index ? { ...h, end: newEnd } : h)
    );
  };

  const handleEliminarHorarioEditar = (index: number) => {
    setEditHorarios(prev => prev.filter((_, i) => i !== index));
  };


  const handleAgregarHorario = () => {
    setHorarios((prev) => {
      if (prev.length >= 5) {
        return prev;
      }

      return [
        ...prev,
        {
          titulo: `Horario ${prev.length + 1}`,
          start: null,  // ← dejamos vacío
          end: null,    // ← dejamos vacío
          operationMode: 1,
          order: prev.length + 1
        }
      ];
    });

    const handleStartDateChange = (index: number, newStart: Date) => {
      setHorarios(prev =>
        prev.map((h, i) => i === index ? { ...h, start: newStart } : h)
      );
    };

    const handleEndDateChange = (index: number, newEnd: Date) => {
      setHorarios(prev =>
        prev.map((h, i) => i === index ? { ...h, end: newEnd } : h)
      );
    };

    // Mostrar solo si aún no se ha mostrado
    if (!mostrarModoOperacion) {
      setMostrarModoOperacion(true);
    }
  };
  const handleEliminarHorario = (index: number) => {
    setHorarios((prev) => prev.filter((_, i) => i !== index));
  };

  useEffect(() => {
    if (!selectedCampaign) return;

    setInfoChecks({
      "Horarios": !!selectedCampaign.showSchedules,
      "Prueba de envío de mensaje": !!selectedCampaign.showTestSend,
      "Registros": !!selectedCampaign.showRecordsManager,
      "Mapa de concentración de mensajes": !!selectedCampaign.showCharts,
      "Resultados de envío por día": !!selectedCampaign.showCharts,
    });
  }, [selectedCampaign?.id]);

  const handleCloseSection = async (
    section: "schedules" | "testsend" | "records" | "charts"
  ) => {
    if (!selectedCampaign) return;

    const prevCampaign = selectedCampaign;

    const next = { ...prevCampaign };
    if (section === "schedules") next.showSchedules = false;
    if (section === "testsend") next.showTestSend = false;
    if (section === "records") next.showRecordsManager = false;
    if (section === "charts") next.showCharts = false;

    setSelectedCampaign(next);

    setInfoChecks(prev => ({
      ...prev,
      ...(section === "schedules" ? { "Horarios": false } : {}),
      ...(section === "testsend" ? { "Prueba de envío de mensaje": false } : {}),
      ...(section === "records" ? { "Registros": false } : {}),
      ...(section === "charts"
        ? {
          "Mapa de concentración de mensajes": false,
          "Resultados de envío por día": false,
        }
        : {}),
    }));

    try {
      const url = `${import.meta.env.VITE_API_UPDATE_CAMPAIGNSHOW}`;

      const payload = {
        campaignId: next.id,
        section,
        enabled: false,
      };

      await axios.post(url, payload);

    } catch (e) {
      setSelectedCampaign(prevCampaign);
      setInfoChecks({
        "Horarios": !!prevCampaign.showSchedules,
        "Prueba de envío de mensaje": !!prevCampaign.showTestSend,
        "Registros": !!prevCampaign.showRecordsManager,
        "Mapa de concentración de mensajes": !!prevCampaign.showCharts,
        "Resultados de envío por día": !!prevCampaign.showCharts,
      });
    }
  };

  const mapChecksToSections = (checks: Record<string, boolean>) => ({
    schedules: !!checks["Horarios"],
    testsend: !!checks["Prueba de envío de mensaje"],
    records: !!checks["Registros"],
    charts:
      !!checks["Mapa de concentración de mensajes"] ||
      !!checks["Resultados de envío por día"],
  });

  const handleSaveInfoModal = async () => {
    if (!selectedCampaign) return;

    const prevCampaign = selectedCampaign;
    const prevChecks = { ...infoChecks };

    const desired = mapChecksToSections(infoChecks);

    const current = {
      schedules: !!prevCampaign.showSchedules,
      testsend: !!prevCampaign.showTestSend,
      records: !!prevCampaign.showRecordsManager,
      charts: !!prevCampaign.showCharts,
    };

    const changedSections = (Object.keys(desired) as Array<keyof typeof desired>)
      .filter(section => desired[section] !== current[section]);

    if (changedSections.length === 0) {
      setOpenInfoModal(false);
      return;
    }

    const nextCampaign = {
      ...prevCampaign,
      showSchedules: desired.schedules,
      showTestSend: desired.testsend,
      showRecordsManager: desired.records,
      showCharts: desired.charts,
    };

    setSelectedCampaign(nextCampaign);

    setCampaigns(prev =>
      prev.map(c =>
        c.id === prevCampaign.id ? nextCampaign : c
      )
    );

    try {
      const url = `${import.meta.env.VITE_API_UPDATE_CAMPAIGNSHOW}`;

      await Promise.all(
        changedSections.map(section =>
          axios.post(url, {
            campaignId: prevCampaign.id,
            section,
            enabled: desired[section],
          })
        )
      );

      setOpenInfoModal(false);
    } catch (e) {
      // rollback si falla el backend
      setSelectedCampaign(prevCampaign);
      setInfoChecks(prevChecks);
      setOpenInfoModal(false);
    }
  };

  useEffect(() => {
    const currentSet = selectedTab === 'telefonos' ? selectedTelefonos : selectedVariables;
    setDragColumns(columns.filter(col =>
      !selectedTelefonos.includes(col) || selectedTab === 'telefonos'
    ).filter(col =>
      !selectedVariables.includes(col) || selectedTab === 'variables'
    ));
  }, [selectedTelefonos, selectedVariables, selectedTab, columns]);

  const handleContinue = async () => {
    if (activeStep === 0) {
      if (selectedTelefonos.length === 0) {
        setTitleErrorModal("Faltan teléfonos");
        setMessageErrorModal("Debes seleccionar al menos una columna de teléfonos.");
        setIsErrorModalOpen(true);
        return;
      }

      if (selectedVariables.length === 0) {
        setTitleErrorModal("Faltan variables");
        setMessageErrorModal("Debes seleccionar al menos una variable para continuar.");
        setIsErrorModalOpen(true);
        return;
      }
    }

    if (activeStep === 0 && !postCargaActiva) {


      if (!mostrarValidacionCP) {
        setMostrarValidacionCP(true);
        return;
      }
      if (!sinCodigoPostal && !validateCpColumnPreview()) {
        return;
      }
      const cargaExitosa = await handleSaveTemplate();

      if (!cargaExitosa) return;

      setMostrarValidacionCP(false);
      setPostCargaActiva(true);

      return;
    }
    else if (activeStep === 2) {
      await handleSaveCampaign();
    } else if (activeStep === 1) {
      if (!mensajeAceptado) {
        setMensajeAceptado(true);
        return;
      }
      setActiveStep((prev) => prev + 1);
    } else {
      setActiveStep((prev) => prev + 1);
    }
  };


  const handleSheetChange = (event: SelectChangeEvent<string>) => {
    const selected = event.target.value;
    setSelectedSheet(selected);

    const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[selected], { header: 1 });
    const jsonData = sheet as any[][];
    setExcelData(jsonData);

    const allColumns = jsonData[0] as string[];
    setColumns(allColumns);

    // Clasificación de columnas
    const telCols = allColumns.filter(col =>
      col.toLowerCase().includes("teléfono") || col.toLowerCase().includes("telefono")
    );
    const varCols = allColumns.filter(col => !telCols.includes(col));

    setTelefonos(telCols);
    setVariables(varCols);
  };


  const visibleBlacklistIds = filteredBlackLists.map(item => item.id);

  const allVisibleBlackListsSelected =
    visibleBlacklistIds.length > 0 &&
    visibleBlacklistIds.every(id => selectedBlackListIds.includes(id));

  const someVisibleBlackListsSelected =
    visibleBlacklistIds.some(id => selectedBlackListIds.includes(id));

  const handleSelectAllBlackLists = (event: React.ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;

    if (checked) {
      setSelectedBlackListIds(prev =>
        Array.from(new Set([...prev, ...visibleBlacklistIds]))
      );
    } else {
      setSelectedBlackListIds(prev =>
        prev.filter(id => !visibleBlacklistIds.includes(id))
      );
    }
  };

  const handleToggleBlackList = (id: number) => {
    setSelectedBlackListIds(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const handleToggleBlacklistEnabled = (checked: boolean) => {
    setBlacklistEnabled(checked);

    if (!checked) {
      setSelectedBlackListIds([]);
      setSearchTermBlacklist('');
    }
  };


  useEffect(() => {
    if (!selectedCampaign?.startDate || !showCounter(selectedCampaign)) {
      setElapsedTime("00:00:00");
      return;
    }

    const updateElapsedTime = () => {
      const start = new Date(selectedCampaign.startDate).getTime();

      if (isNaN(start)) {
        setElapsedTime("00:00:00");
        return;
      }

      const now = Date.now();
      const diff = Math.max(now - start, 0);

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const formattedTime =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}`;

      setElapsedTime(formattedTime);
    };

    updateElapsedTime();

    const interval = setInterval(updateElapsedTime, 1000);

    return () => clearInterval(interval);
  }, [selectedCampaign?.id, selectedCampaign?.startDate]);

  const fetchCampaigns = async (roomId?: number | null) => {
    setLoadingPage(true);

    const salaId = roomId ?? selectedRoom?.id;

    if (!salaId) {
      setCampaigns([]);
      setSelectedCampaign(null);
      setSelectedCampaignId(null);
      setLoadingPage(false);
      return;
    }

    try {
      const url = `${import.meta.env.VITE_API_GET_CAMPAIGN}${salaId}`;
      const response = await axios.get(url);

      if (response.status === 200) {
        const campaignsData = response.data as CampaignFullResponse[];

        setCampaigns(campaignsData);

        const firstCampaign = campaignsData[0];

        console.log("CampaignId solicitado desde Home:", requestedCampaignId);
        console.table(
          campaignsData.map(c => ({
            id: c.id,
            name: c.name,
          }))
        );

        const campaignToSelect = requestedCampaignId
          ? campaignsData.find(c => Number(c.id) === Number(requestedCampaignId))
          : selectedCampaignId
            ? campaignsData.find(c => Number(c.id) === Number(selectedCampaignId))
            : firstCampaign;

        if (campaignToSelect) {
          setSelectedCampaignId(campaignToSelect.id);
          setSelectedCampaign(campaignToSelect);

          if (requestedCampaignId && Number(campaignToSelect.id) === Number(requestedCampaignId)) {
            localStorage.removeItem("campaignToOpenId");
          }
        } else {
          console.warn(
            "No se encontró la campaña solicitada en el listado:",
            requestedCampaignId
          );

          setSelectedCampaignId(firstCampaign?.id || null);
          setSelectedCampaign(firstCampaign || null);
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingPage(false);
    }
  };

  useEffect(() => {
    if (!requestedCampaignId) return;
    if (!campaigns || campaigns.length === 0) return;

    const campaign = campaigns.find(
      c => Number(c.id) === Number(requestedCampaignId)
    );

    if (!campaign) {
      console.warn(
        "La campaña enviada por URL no existe en campaigns:",
        requestedCampaignId
      );
      return;
    }

    setSelectedCampaignId(campaign.id);
    setSelectedCampaign(campaign);
    localStorage.removeItem("campaignToOpenId");
  }, [requestedCampaignId, campaigns]);

  const [selectedCampaigns, setSelectedCampaigns] = useState<number[]>([]);
  const [validandoCp, setValidandoCp] = useState(false);
  const [cpSelectError, setCpSelectError] = useState(false);
  const [cpSelectErrorMessage, setCpSelectErrorMessage] = useState("");
  const [cpValidationResult, setCpValidationResult] = useState<{
    columna: string;
    muestra: number;
    validos: number;
    invalidos: number;
    vacios: number;
    ejemplosInvalidos: string[];
  } | null>(null);

  const normalizeCpFront = (value: any): string | null => {
    if (value === undefined || value === null) return null;

    const raw = String(value).trim();
    if (!raw) return null;

    let digits = raw.replace(/\D/g, "");

    // Si Excel convirtió 01000 en 1000
    if (digits.length === 4) {
      digits = digits.padStart(5, "0");
    }

    if (digits.length !== 5) return null;

    const cpNumber = Number(digits);

    // Rango permitido: 01000 a 99998
    if (cpNumber < 1000 || cpNumber > 99998) return null;

    return digits;
  };

  const validateCpColumnPreview = (columnName?: string): boolean => {
    const cpColumn = columnName ?? selectPostalCode;

    if (sinCodigoPostal) {
      setCpValidationResult(null);
      setCpSelectError(false);
      setCpSelectErrorMessage("");
      return true;
    }

    if (!cpColumn || cpColumn === "Seleccionar") {
      setCpValidationResult(null);
      setCpSelectError(true);
      setCpSelectErrorMessage(
        "Ingresa un dato válido para cada teléfono registrado, los códigos postales válidos deberán encontrarse en el rango de 01000 a 99998."
      );
      return false;
    }

    const colIndex = columns.indexOf(cpColumn);

    if (colIndex < 0) {
      setCpValidationResult(null);
      setCpSelectError(true);
      setCpSelectErrorMessage(
        "Ingresa un dato válido para cada teléfono registrado, los códigos postales válidos deberán encontrarse en el rango de 01000 a 99998."
      );
      return false;
    }

    // Importante:
    // excelData[0] es encabezado, porque de ahí salen columns.
    // Por eso SIEMPRE empezamos en slice(1).
    const rows = excelData
      .slice(1)
      .filter(row =>
        row &&
        row.some(cell =>
          cell !== undefined &&
          cell !== null &&
          String(cell).trim() !== ""
        )
      )
      .slice(0, 1000);

    let revisados = 0;
    let validos = 0;
    let invalidos = 0;
    let vacios = 0;
    const ejemplosInvalidos: string[] = [];

    for (const row of rows) {
      const rawValue = row?.[colIndex];
      revisados++;

      if (
        rawValue === undefined ||
        rawValue === null ||
        String(rawValue).trim() === ""
      ) {
        vacios++;

        if (ejemplosInvalidos.length < 5) {
          ejemplosInvalidos.push("(vacío)");
        }

        continue;
      }

      const normalized = normalizeCpFront(rawValue);

      if (normalized) {
        validos++;
      } else {
        invalidos++;

        if (ejemplosInvalidos.length < 5) {
          ejemplosInvalidos.push(String(rawValue));
        }
      }
    }

    setCpValidationResult({
      columna: cpColumn,
      muestra: revisados,
      validos,
      invalidos,
      vacios,
      ejemplosInvalidos,
    });

    console.log("Validación CP:", {
      columna: cpColumn,
      muestra: revisados,
      validos,
      invalidos,
      vacios,
      ejemplosInvalidos,
    });

    // const esValida =
    //   rows.length > 0 &&
    //   validos > 0 &&
    //   invalidos === 0 &&
    //   vacios === 0;

    // if (!esValida) {
    //   setCpSelectError(true);
    //   setCpSelectErrorMessage(
    //     "Ingresa un dato válido para cada teléfono registrado, los códigos postales válidos deberán encontrarse en el rango de 01000 a 99998."
    //   );
    //   return false;
    // }

    // Escenario 1: La columna seleccionada no contiene ningún CP válido
    if (validos === 0) {
      setCpSelectError(true);
      setCpSelectErrorMessage(
        "Columna no válida. Elige una columna con códigos postales asignados a cada teléfono. El código postal debe contar con 5 dígitos numéricos y estar en el rango de 01000 a 99998."
      );
      return false;
    }

    // Escenario 2: Existen códigos postales inválidos
    const totalInvalidos = invalidos + vacios;

    if (totalInvalidos > 0) {
      setCpSelectError(true);
      setCpSelectErrorMessage(
        `Se encontraron ${totalInvalidos} códigos postales inválidos. Asegúrate que tengan 5 dígitos numéricos y estén en el rango de 01000 a 99998.`
      );
      return false;
    }

    setCpSelectError(false);
    setCpSelectErrorMessage("");
    return true;

    setCpSelectError(false);
    setCpSelectErrorMessage("");
    return true;
  };

  const handleCpColumnChange = (value: string) => {
    setSelectPostalCode(value);

    if (value) {
      setSinCodigoPostal(false);
    }

    setCpSelectError(false);
    setCpSelectErrorMessage("");
    setCpValidationResult(null);

    if (!value || value === "Seleccionar") {
      return;
    }

    setLoadingTemplates(true);
    setLoading(true);

    window.setTimeout(() => {
      try {
        validateCpColumnPreview(value);
      } finally {
        setLoadingTemplates(false);
        setLoading(false);
      }
    }, 80);
  };

  const isFinalizada = (c: any) => {
    if (!c.schedules || c.schedules.length === 0) return true;

    const now = new Date();

    return !c.schedules.some((h: any) => {
      const start = new Date(h.startDateTime);
      const end = new Date(h.endDateTime);
      return start <= now && now <= end;
    });
  };

  const filteredCampaigns = orderedCampaigns
    .filter(c => {
      if (campaignFilter === 'encendidas') {
        return c.autoStart && !isFinalizada(c);
      }

      if (campaignFilter === 'detenidas') {
        return !c.autoStart || isFinalizada(c);
      }

      return true;
    })
    .filter(c =>
      c.name.toLowerCase().includes(Serchterm.toLowerCase())
    );

  const [pinnedCampaigns, setPinnedCampaigns] = useState<number[]>([]);

  const colorScale = scaleLinear<string>()
    .domain([0, 50])
    .range(["#F5E8EA", "#7B354D"]);

  const [panelAbierto, setPanelAbierto] = useState(true);

  const [horarios, setHorarios] = useState<Horario[]>([{
    titulo: "Horario 1",
    start: null,
    end: null,
    operationMode: 1, // opcional
    order: 1          // opcional
  }]);
  const [mostrarModoOperacion, setMostrarModoOperacion] = useState(false);

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const current = selectedTab === 'telefonos' ? [...selectedTelefonos] : [...selectedVariables];
    const [moved] = current.splice(result.source.index, 1);
    current.splice(result.destination.index, 0, moved);

    if (selectedTab === 'telefonos') {
      setSelectedTelefonos(current);
    } else {
      setSelectedVariables(current);
    }
  };

  const columnsToRender = selectedTab === 'telefonos'
    ? [...telefonos, ...variables.filter(v => !telefonos.includes(v))]
    : [...variables, ...telefonos.filter(t => !variables.includes(t))];

  const currentSelected = selectedTab === 'telefonos' ? selectedTelefonos : selectedVariables;

  const handleOpenModal = () => {
    if (!canCreateDeleteCampaigns) return;
    if (templates.length === 0) {
      fetchTemplates();
    }
    if (blackLists.length === 0) {
      fetchBlackLists();
    }
    resetUploadState();
    validateCampaignDemo();
    setOpenCreateCampaignModal(true);
  };

  const handleSaveTemplate = async (): Promise<boolean> => {
    setLoadingTemplates(true);
    setLoading(true);
    const sessionId = crypto.randomUUID();
    const createdBy = localStorage.getItem("userName") || "frontend";
    const sheetName = selectedSheet;
    sessionIdRef.current = sessionId;

    try {
      if (!uploadedFileBase64 || selectedTelefonos.length === 0 || selectedVariables.length === 0) {
        throw new Error("Faltan campos requeridos");
      }

      const cpColumn =
        sinCodigoPostal || !selectPostalCode
          ? null
          : selectPostalCode;

      const payload = {
        Base64File: uploadedFileBase64,
        SheetName: sheetName,
        PhoneColumns: selectedTelefonos,
        DatoColumns: selectedVariables.filter(v => v !== cpColumn),
        CpColumn: cpColumn,
        SessionId: sessionIdRef.current,
        CreatedBy: createdBy
      };

      const response = await axios.post(
        `${import.meta.env.VITE_API_ADD_TMPSAVEFILE}`,
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200) {
        setMessageChipBar("Registros añadidos con éxito");
        setEstadisticasCarga(response.data);
      }
      return true;
    } catch (error) {
      console.error(error);
      setOpenCreateCampaignModal(false);
      setIsErrorModalOpen(true);
      setTitleErrorModal('Error al cargar archivo');
      setMessageErrorModal('Ocurrió un error al intentar cargar el archivo. Inténtalo más tarde.');
      return false;
    } finally {
      setLoadingTemplates(false);
      setLoading(false);
    }
  };

  const totalRegistros = (estadisticasCarga?.registrosCargados || 0) + (estadisticasCarga?.registrosFallidos || 0);
  const porcentajeRegistrosCargados = totalRegistros > 0
    ? Math.round((estadisticasCarga?.registrosCargados || 0) * 100 / totalRegistros)
    : 0;

  const totalTelefonos = (estadisticasCarga?.telefonosCargados || 0) + (estadisticasCarga?.telefonosFallidos || 0);
  const porcentajeTelefonosCargados = totalTelefonos > 0
    ? Math.round((estadisticasCarga?.telefonosCargados || 0) * 100 / totalTelefonos)
    : 0;

  const cpColumnSelected =
    estadisticasCarga?.cpColumn ??
    (
      sinCodigoPostal || !selectPostalCode || selectPostalCode === "Seleccionar"
        ? null
        : selectPostalCode
    );

  const selectedTelefonosConCp = cpColumnSelected &&
    !selectedTelefonos.includes(cpColumnSelected)
    ? [...selectedTelefonos, cpColumnSelected]
    : selectedTelefonos;


  const resetUploadState = () => {
    setUploadedFile(null);
    setUploadedFileBase64('');
    if (fileInputRef.current) fileInputRef.current.value = '';

    setEstadisticasCarga(null);
    setPostCargaActiva(false);
    setFileError(false);
    setFileSuccess(false);

    setSelectedTelefonos([]);
    setSelectedVariables([]);
    setCheckedTelefonos([]);

    setWorkbook(null);
    setSheetNames([]);
    setSelectedSheet('');
    setColumns([]);
    setExcelData([]);
    setBase64File('');
    setActiveStep(-1);
    setCampaignName('');
    setAllowConcatenation(false);
    setAllowSpecialCharacters(false);

  };

  const resetDuplicateName = () => {
    setDuplicateName('');
  };

  const handleCloseModalCampaña = () => {
    setOpenCreateCampaignModal(false);
    setTelefonos([]);
    setVariables([]);
    setCampaignName('');
    setMensajeTexto('');
    setTipoMensaje('escrito');
    setMensajeAceptado(false);
    setSelectedTemplate(undefined);
    setFlashEnabled(false);
    setAutoStart(false);
    setAniEnabled(false);
    setRecycleEnabled(false);
    setIsChecked(false);
    setRecycleType('todos');
    setIncludeUncontacted(false);
    setRecycleCount(1);
    setBlacklistEnabled(false);
    setSelectedBlackListIds([]);
    setSinCodigoPostal(false);
    setHorarios([{
      titulo: "Horario 1",
      start: null,
      end: null,
      operationMode: 1,
      order: 1
    }]);
    setMostrarModoOperacion(false);
    setPostCargaActiva(false);
    setActiveStep(-1);
    setUploadedFile(null);
    setUploadedFileBase64('');
    setSelectedTelefonos([]);
    setSelectedVariables([]);
    setCheckedTelefonos([]);
    setEstadisticasCarga(null);
    sessionIdRef.current = null;
    setFileError(false);
    setFileSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setWorkbook(null);
    setSheetNames([]);
    setSelectedSheet('');
    setColumns([]);
    setExcelData([]);
    setBase64File('');
    setUploadedFileBase64('');
    setOpenCreateCampaignModal(false);
    closeCalendar();
    setAnchorEl(null);
    resetUploadState();
    setMostrarValidacionCP(false);
    setSelectPostalCode("");
  };


  const handleRemoveUploadedFile = (e: React.MouseEvent) => {
    e.stopPropagation();

    setUploadedFile(null);
    setUploadedFileBase64('');
    setFileError(false);
    setFileSuccess(false);

    setWorkbook(null);
    setSheetNames([]);
    setSelectedSheet('');
    setColumns([]);
    setExcelData([]);
    setBase64File('');

    setTelefonos([]);
    setVariables([]);

    setSelectedTelefonos([]);
    setSelectedVariables([]);
    setCheckedTelefonos([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const toLocalISOString = (date: Date) => {
    const pad = (n: number) => n.toString().padStart(2, '0');

    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:00`;
  };


  useEffect(() => {
    if (!campaigns?.length) return;
    if (!pinnedCampaignId) return;

    const pinned = campaigns.find(c => c.id === pinnedCampaignId);
    if (!pinned) return;

    setSelectedCampaign(pinned);
  }, [campaigns, pinnedCampaignId]);
  const handleSaveCampaign = async () => {
    if (!canCreateDeleteCampaigns) return;
    setLoading(true);
    try {
      const salaId = selectedRoom?.id;
      if (!salaId) return;
      const payload = {
        campaigns: {
          name: campaignName,
          RoomId: salaId,
          message: mensajeTexto,
          useTemplate: tipoMensaje === "plantilla",
          templateId: tipoMensaje === "plantilla" ? selectedTemplate?.id : null,
          autoStart: autoStart,
          flashMessage: flashEnabled,
          customANI: aniEnabled,
          senderRotation:
            tipoNumero === 'largo' &&
              aniEnabled &&
              selectedAni === 'rotativo_regionalizado'
              ? 1
              : 0,
          recycleRecords: recycleEnabled,
          numberType: tipoNumero === 'corto' ? 1 : 2,
          createdDate: new Date().toISOString(),
          concatenate: shouldConcatenate,
          shortenUrls: shouldShortenUrls,
          Concatenated: allowConcatenation,
          SpecialCharacters: allowSpecialCharacters
        },
        campaignSchedules: horarios.map((h, index) => ({
          startDateTime: toLocalISOString(h.start!),
          endDateTime: toLocalISOString(h.end!),
          operationMode: recycleEnabled ? 2 : 1,
          order: index + 1
        })),
        campaignRecycleSetting: recycleEnabled ? {
          typeOfRecords: recycleType,
          includeNotContacted: includeUncontacted,
          numberOfRecycles: recycleCount
        } : null,
        blacklistIds: blacklistEnabled ? selectedBlackListIds : [],
        sessionId: sessionIdRef.current,
        saveAsTemplate: saveAsTemplate,
        templateName: templateName,
        Concatenated: allowConcatenation,
        SpecialCharacters: allowSpecialCharacters,
      };

      const response = await axios.post(
        `${import.meta.env.VITE_API_ADD_CAMPAIGN}`,
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200) {
        setMessageChipBar("Campaña Agregada con Exito");
        setShowChipBarAdd(true);
        setTimeout(() => setShowChipBarAdd(false), 3000);
      }
    } catch (error) {
      var errorMessage = error.response.data.description;
      setMessageErrorModal(errorMessage);
      setTitleErrorModal("Error al genera la campaña");
      setIsErrorModalOpen(true);
    }
    finally {
      handleCloseModalCampaña();
      setLoading(false);
      await fetchCampaigns();
    }
  };

  const progresoCampaña = selectedCampaign?.numeroInicial
    ? Math.round((selectedCampaign.numeroActual / selectedCampaign.numeroInicial) * 100)
    : 0;

  const now = new Date();

  const getScheduleStatus = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    if (endDate < now) return 'expired';
    if (startDate > now) return 'upcoming';
    return 'current';
  };

  const totalProcesados = selectedCampaign?.numeroActual ?? 0;

  const getPercentage = (valor: number) =>
    totalProcesados > 0 ? `${Math.round((valor / totalProcesados) * 100)}%` : "0%";


  const total = selectedCampaign?.numeroInicial ?? 0;
  const getRatePercent = (valor: number) =>
    total > 0 ? Math.round((valor / total) * 100) : 0;
  const barData = [
    { name: "En proceso", value: selectedCampaign?.inProcessCount ?? 0, color: "#A17EFF" },
    { name: "Entregados", value: selectedCampaign?.deliveredCount ?? 0, color: "#F6B960" },
    { name: "No entregados", value: selectedCampaign?.notDeliveredCount ?? 0, color: "#5EBBFF" },
    { name: "No enviados", value: selectedCampaign?.notSentCount ?? 0, color: "#FF88BB" },
    { name: "Fallidos", value: selectedCampaign?.failedCount ?? 0, color: "#A6A6A6" },
    { name: "Excepciones", value: selectedCampaign?.exceptionCount ?? 0, color: "#7DD584" }
  ];


  const getRate = (cantidad: number) =>
    total > 0 ? `${Math.round((cantidad / total) * 100)}%` : "0%";

  const indicadores = [
    { label: "Tasa de en proceso", value: getRate(selectedCampaign?.inProcessCount ?? 0), color: "#A17EFF" },
    { label: "Tasa de entrega", value: getRate(selectedCampaign?.deliveredCount ?? 0), color: "#F6B960" },
    { label: "Tasa de no entrega", value: getRate(selectedCampaign?.notDeliveredCount ?? 0), color: "#5EBBFF" },
    { label: "Tasa de no envío", value: getRate(selectedCampaign?.notSentCount ?? 0), color: "#FF88BB" },
    { label: "Tasa de falla", value: getRate(selectedCampaign?.failedCount ?? 0), color: "#A6A6A6" },
    { label: "Tasa de excepción", value: getRate(selectedCampaign?.exceptionCount ?? 0), color: "#7DD584" }
  ];


  const handleContinuarEditar = () => {
    if (editActiveStep === -1) {

      setEditActiveStep(1);
    } else if (editActiveStep === 1) {

      setEditActiveStep(2);
    }
  };


  const handleGuardado = () => {
    handleEditCampaign();
  };


  const handleAtrasEditar = () => {
    if (editActiveStep === 1) {

      setEditActiveStep(-1)
    } else {
      setEditActiveStep(editActiveStep - 1)
    }
  };

  const handleSelectCampaign = (selected: CampaignFullResponse) => {
    if (selectedCampaign?.id === selected.id) return;

    localStorage.removeItem("campaignToOpenId");

    if (location.search.includes("campaignId")) {
      navigate(location.pathname, { replace: true });
    }

    setSelectedCampaignId(selected.id);

    setInfoChecks({
      "Horarios": !!selected.showSchedules,
      "Prueba de envío de mensaje": !!selected.showTestSend,
      "Registros": !!selected.showRecordsManager,
      "Mapa de concentración de mensajes": !!selected.showCharts,
      "Resultados de envío por día": !!selected.showCharts,
    });

    setSelectedCampaign(selected);
    setPhone('');
    setError(false);
  };

  const handleCloseEditModal = () => {
    setOpenEditCampaignModal(false);
    setEditActiveStep(0);
    setEditUsarListaNegra(false);
    setEditSelectedBlackListIds([]);
    closeCalendar();
  };

  const closeCalendar = () => {
    setCalendarOpen(false);
    setCalendarAnchor(null);
    setCalendarTarget(null);
    setCurrentHorarioIndex(null);
    setCalendarInitialDate(null);
  };

  const handleEditCampaign = async () => {
    if (!canCreateDeleteCampaigns) return;
    try {
      if (!selectedCampaign?.id) return;

      const salaId = selectedRoom?.id;
      if (!salaId) return;

      const payload = {
        campaigns: {
          id: selectedCampaign.id,
          name: editCampaignName,
          RoomId: salaId,
          message: EditMensaje,
          autoStart: editAutoStart,
          flashMessage: editFlash,
          customANI: editCustomAni,
          recycleRecords: editReciclar,
          numberType: editIsLongNumber ? 2 : 1,
          createdDate: selectedCampaign.createdDate || new Date().toISOString(),
          shouldConcatenate: false,
          shouldShortenUrls: false,
        },
        campaignSchedules: editHorarios.map((h, index) => ({
          startDateTime: h.start?.toISOString(),
          endDateTime: h.end?.toISOString(),
          operationMode: editReciclar ? 2 : 1,
          order: index + 1
        })),
        campaignRecycleSetting: editReciclar ? {
          typeOfRecords: recycleType,
          includeNotContacted: includeUncontacted,
          numberOfRecycles: recycleCount
        } : null,
        blacklistIds: editUsarListaNegra ? selectedBlackListIds : [],
        sessionId: sessionIdRef.current || "",
        saveAsTemplate: editGuardarComoPlantilla,
        templateName: editTemplateName,
      };

      const response = await axios.post(
        `${import.meta.env.VITE_API_EDIT_CAMPAIGN}`,
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200) {
        setMessageChipBar("Campaña actualizada con éxito");
        setShowChipBarAdd(true);
        setTimeout(() => setShowChipBarAdd(false), 3000);
        setOpenEditCampaignModal(false);
        await fetchCampaigns();
      }
    } catch (error) {
      setTitleErrorModal("Error al actualizar campaña");
      setMessageErrorModal("No ha sido posible actualizar la campaña. Intente más tarde.");
      setIsErrorModalOpen(true);
      setOpenDeleteModal(false);
    }
  };

  const handleDeleteCampaign = async (ids?: number | number[]) => {
    if (!canCreateDeleteCampaigns) return;
    setLoading(true);
    try {
      const idArray = Array.isArray(ids) ? ids : ids ? [ids] : [];

      if (idArray.length === 0) {
        setOpenDeleteModal(false);
        return;
      }


      const campanasBloqueadas = idArray
        .map(id => campaigns.find(c => c.id === id))
        .filter((c): c is CampaignFullResponse => !!c)
        .filter(c => isCampaignRunning(c));

      if (campanasBloqueadas.length > 0) {
        setTitleErrorModal("Error al eliminar campaña");
        setMessageErrorModal(
          "No ha sido posible eliminar una o más campañas porque se encuentran iniciadas y dentro de un horario vigente."
        );
        setIsErrorModalOpen(true);
        setOpenDeleteModal(false);
        return;
      }

      await axios.post(
        `${import.meta.env.VITE_API_DELETE_CAMPAIGN}`,
        idArray,
        { headers: { 'Content-Type': 'application/json' } }
      );

      setOpenDeleteModal(false);
      setCampaignToDelete(null);
      setMessageChipBar("Campaña(s) eliminada(s) con éxito");
      setShowChipBarAdd(true);
      setTimeout(() => setShowChipBarAdd(false), 3000);
      setSelectedCampaigns([]);
      await fetchCampaigns();
    } catch (error) {
      setTitleErrorModal("Error al eliminar campaña");
      setMessageErrorModal("No ha sido posible eliminar la campaña. Intente más tarde.");
      setIsErrorModalOpen(true);
      setOpenDeleteModal(false);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDuplicateCampaign = async () => {
    if (!canDuplicateCampaigns) return;
    try {
      const horariosInvalidos =
        duplicateHorarios.length === 0 ||
        duplicateHorarios.some(h =>
          !h.start ||
          !h.end ||
          h.end <= h.start
        );

      if (horariosInvalidos) {
        setTitleErrorModal("Horario inválido");
        setMessageErrorModal("Debes seleccionar una fecha de inicio y fin válida para duplicar la campaña.");
        setIsErrorModalOpen(true);
        return;
      }

      const payload = {
        campaignIdToClone: selectedCampaign?.id,
        newName: duplicateName,
        newSchedules: duplicateHorarios.map((h, index) => ({
          startDateTime: toLocalISOString(h.start!),
          endDateTime: toLocalISOString(h.end!),
          operationMode: h.operationMode ?? 1,
          order: index + 1
        }))
      };

      console.log("Payload duplicar campaña:", payload);

      const response = await axios.post(
        `${import.meta.env.VITE_API_CLONE_CAMPAIGN}`,
        payload,
        { headers: { 'Content-Type': 'application/json' } }
      );

      if (response.status === 200) {
        setOpenDuplicateModal(false);
        setMessageChipBar("Campaña duplicada con éxito");
        setShowChipBarAdd(true);
        setTimeout(() => setShowChipBarAdd(false), 3000);
      }
    } catch (error) {
      setTitleErrorModal("Error al duplicar la campaña");
      setMessageErrorModal("No ha sido posible duplicar la campaña. Intente más tarde.");
      setIsErrorModalOpen(true);
    } finally {
      await fetchCampaigns();
      setOpenDuplicateModal(false);
    }
  };

  const handleStartCampaign = async (campaign: any) => {
    if (!canStartStopCampaigns) return;
    const updated = {
      ...campaign,
      autoStart: !campaign.autoStart,
      startDate: !campaign.autoStart ? new Date().toISOString() : null
    };
    setCampaigns(prev =>
      prev.map(c => (c.id === campaign.id ? updated : c))
    );
    const requestUrl = `${import.meta.env.VITE_API_STAR_CAMPAIGN}${campaign.id}`
    await axios.get(requestUrl);

    setSelectedCampaign(updated);

  };

  const handleOpenDuplicateModal = (campaign: CampaignFullResponse) => {
    if (!canDuplicateCampaigns) return;
    setSelectedCampaign(campaign);
    setDuplicateAutoStart(campaign.autoStart);
    setDuplicateHorarios([{ start: null, end: null, operationMode: 1 }]);

    setOpenDuplicateModal(true);
  };

  const handleAddDuplicateHorario = () => {
    if (duplicateHorarios.length < 5) {
      setDuplicateHorarios(prev => [
        ...prev,
        {
          start: null,
          end: null,
          operationMode: 1
        }
      ]);
    }
  };


  const handleRemoveDuplicateHorario = (index: number) => {
    if (duplicateHorarios.length > 1) {
      setDuplicateHorarios(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleDuplicateHorarioChange = (index: number,
    field: 'start' | 'end',
    value: Date) => {
    const updated = [...duplicateHorarios];
    updated[index][field] = value;
    setDuplicateHorarios(updated);
  };

  const isEditNameInvalid = !!(
    editCampaignName &&
    (editCampaignName.length > 40 || !/^[a-zA-Z0-9ñÑ ]+$/.test(editCampaignName))
  );

  const isNameInvalid = !!(
    campaignName &&
    (campaignName.length > 40 || !/^[a-zA-Z0-9ñÑ ]+$/.test(campaignName))
  );

  const isDuplicateNameInvalid = !!(
    duplicateName &&
    (duplicateName.length > 40 || !/^[a-zA-Z0-9ñÑ ]+$/.test(duplicateName))
  );

  useEffect(() => {
    if (campaigns.length === 0) return;

    const sentCounts: Record<string, number> = {};
    const respondedCounts: Record<string, number> = {};

    campaigns.forEach(campaign => {
      campaign.campaignContactScheduleSendDTO?.forEach(send => {
        if (send.state) {
          // 🔥 Contar todos los enviados (sin importar si respondieron)
          sentCounts[send.state] = (sentCounts[send.state] || 0) + 1;

          // 🔥 Contar solo los respondidos (si tiene responseMessage no vacío)
          if (send.responseMessage !== null && send.responseMessage!.trim() !== "") {
            respondedCounts[send.state] = (respondedCounts[send.state] || 0) + 1;
          }
        }
      });
    });

    const mappedSent = Object.entries(sentCounts).map(([stateName, messages]) => ({ stateName, messages }));
    const mappedResponded = Object.entries(respondedCounts).map(([stateName, messages]) => ({ stateName, messages }));

    setStateMessageCounts(mappedSent);
    setStateRespondedCounts(mappedResponded);
  }, [campaigns]);


  const handleTogglePinCampaign = (campaignId: number) => {
    const roomId = getRoomIdFromStorage();
    if (!roomId) return;

    const key = pinnedKey(roomId);

    setPinnedCampaignIds(prev => {
      const exists = prev.includes(campaignId);
      const next = exists ? prev.filter(id => id !== campaignId) : [...prev, campaignId];

      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  };



  const getRoomIdFromStorage = (): number | null => {
    try {
      const raw = localStorage.getItem("selectedRoom");
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.id ? Number(parsed.id) : null;
    } catch {
      return null;
    }
  };


  useEffect(() => {
    const roomId = getRoomIdFromStorage();
    if (!roomId) return;

    const raw = localStorage.getItem(pinnedKey(roomId));
    if (!raw) {
      setPinnedCampaignIds([]);
      return;
    }

    try {
      const arr = JSON.parse(raw);
      setPinnedCampaignIds(Array.isArray(arr) ? arr.map(Number) : []);
    } catch {
      setPinnedCampaignIds([]);
    }
  }, []);

  useEffect(() => {
    const roomId = selectedRoom?.id;

    if (!roomId) {
      setPinnedCampaignId(null);
      return;
    }

    const saved = localStorage.getItem(`o2c_pinnedCampaignId_${roomId}`);
    setPinnedCampaignId(saved ? Number(saved) : null);

  }, [selectedRoom?.id]);

  useEffect(() => {
    if (!selectedCampaign?.id || !selectedCampaign.schedules) return;

    const checkAndFetch = () => {
      const now = new Date();

      const isActive = selectedCampaign.schedules.some(schedule => {
        const start = new Date(schedule.startDateTime);
        const end = new Date(schedule.endDateTime);
        return start <= now && now <= end;
      });

      if (isActive) {
        const requestUrl = `${import.meta.env.VITE_SMS_API_URL}${import.meta.env.VITE_API_UPDATE_CAMPAIGN}${selectedCampaign.id}`
        fetch(requestUrl)
          .then(res => res.json())
          .then(data => {
            setSelectedCampaign(data); // refresca solo el seleccionado
          })
          .catch(err => {
            console.error("Error refrescando selectedCampaign:", err);
          });

        const sentCounts: Record<string, number> = {};
        const respondedCounts: Record<string, number> = {};
        selectedCampaign.campaignContactScheduleSendDTO?.forEach(send => {
          if (send.state) {
            // 🔥 Contar todos los enviados (sin importar si respondieron)
            sentCounts[send.state] = (sentCounts[send.state] || 0) + 1;

            // 🔥 Contar solo los respondidos (si tiene responseMessage no vacío)
            if (send.responseMessage !== null && send.responseMessage!.trim() !== "") {
              respondedCounts[send.state] = (respondedCounts[send.state] || 0) + 1;
            }
          }
        });


        const mappedSent = Object.entries(sentCounts).map(([stateName, messages]) => ({ stateName, messages }));
        const mappedResponded = Object.entries(respondedCounts).map(([stateName, messages]) => ({ stateName, messages }));

        setStateMessageCounts(mappedSent);
        setStateRespondedCounts(mappedResponded);
      }
    };

    const interval = setInterval(checkAndFetch, 5000); // revisa cada 5 seg

    return () => clearInterval(interval); // limpia cuando cambia o desmonta
  }, [selectedCampaign?.id, selectedCampaign?.schedules]);
  const [isChecked, setIsChecked] = useState(false);



  const handleSend = async () => {
    if (!phone) {
      console.error('Faltan datos obligatorios');
      return;
    }
    const clientId = JSON.parse(localStorage.getItem('userData') || '{}');
    try {
      const payload = {
        From: "",
        To: [phone],
        Message: selectedCampaign?.message || null,
        TemplateId: null,
        ClientID: clientId.idCliente || null,
        UserID: clientId.id
      };

      const requestUrl = `${import.meta.env.VITE_API_MESSAGE_SEND}`;
      const response = await axios.post(requestUrl, payload);

      if (response.status === 200) {
        setMessageChipBar("Mensaje enviado con exito");
        setShowChipBarAdd(true);
      } else {
        setTitleErrorModal("Error en el envio");
        setMessageErrorModal("Intente más tarde");
        setIsErrorModalOpen(true);
      }
    } catch (error) {
      setTitleErrorModal("Error en el envio");
      setMessageErrorModal("Intente más tarde");
      setIsErrorModalOpen(true);
    }
  };

  const nameRegex = /^[a-zA-Z0-9À-ÿÑñ\s]{2,40}$/;

  const isFormatInvalid =
    duplicateName.trim().length > 0 &&
    !nameRegex.test(duplicateName);

  const isRequiredEmpty =
    duplicateName.trim().length === 0 && duplicateName;

  const validacionCompleta =
    sinCodigoPostal ||
    (
      selectPostalCode !== "" &&
      selectPostalCode !== "Seleccionar" &&
      !cpSelectError
    );


  const canDuplicate =
    !!duplicateName.trim() &&
    !isFormatInvalid &&
    duplicateHorarios.length >= 1 &&
    !!duplicateHorarios[0].start &&
    !!duplicateHorarios[0].end;

  const isNextDisabled = (() => {
    switch (activeStep) {
      case -1:
        const horariosInvalidos =
          !horarios.length ||
          horarios.some(h =>
            !h.start ||
            !h.end ||
            h.end <= h.start
          );


        return (
          campaignName.trim() === '' ||
          isNameInvalid ||
          horariosInvalidos
        );
      case 0: {
        const hasValidFile =
          !!uploadedFileBase64 &&
          !!uploadedFile &&
          fileSuccess &&
          !fileError;

        const hasSelectedSheet = !!selectedSheet;

        const hasAtLeastOnePhone =
          Array.isArray(selectedTelefonos) &&
          selectedTelefonos.length > 0;

        const hasAtLeastOneVariable =
          Array.isArray(selectedVariables) &&
          selectedVariables.length > 0;

        return !(
          hasValidFile &&
          hasSelectedSheet &&
          hasAtLeastOnePhone &&
          hasAtLeastOneVariable
        );
      }


      default:
        return false;

    }
  })();

  const handleBackCreate = () => {
    if (activeStep === 1 && mensajeAceptado) {
      setMensajeAceptado(false);

      setTipoMensaje('escrito');
      setSelectedTemplate(undefined);
      setMensajeTexto('');
      setAllowConcatenation(false);
      setAllowSpecialCharacters(false);

      return;
    }

    // En cualquier otro caso, retroceder de paso normalmente
    setActiveStep((prev) => prev - 1);
    setMostrarValidacionCP(false);
    setSinCodigoPostal(false);
    setSelectPostalCode("");
  };


  // ✅ Créditos de la sala (desde localStorage)
  const [roomCredits, setRoomCredits] = useState<number>(0);

  useEffect(() => {
    const readCredits = () => {
      try {
        const room = getSelectedRoom();
        const credits = Number((room as any)?.credits ?? (room as any)?.credit ?? 0);
        setRoomCredits(isNaN(credits) ? 0 : credits);
      } catch {
        setRoomCredits(0);
      }
    };

    readCredits();

    window.addEventListener("storageUpdate", readCredits);

    return () => {
      window.removeEventListener("storageUpdate", readCredits);
    };
  }, []);

  const canSendQuickTest = !!phone && !error && roomCredits > 0;

  const hasCurrentSchedule = (campaign: any) =>
    campaign?.schedules?.some((h: any) =>
      getScheduleStatus(h.startDateTime, h.endDateTime) === "current"
    ) ?? false;

  const hasUpcomingSchedule = (campaign: any) =>
    campaign?.schedules?.some((h: any) =>
      getScheduleStatus(h.startDateTime, h.endDateTime) === "upcoming"
    ) ?? false;

  const hasExpiredSchedule = (campaign: any) =>
    campaign?.schedules?.some((h: any) =>
      getScheduleStatus(h.startDateTime, h.endDateTime) === "expired"
    ) ?? false;

  const isCampaignRunning = (campaign: any) =>
    campaign?.autoStart && hasCurrentSchedule(campaign);

  const getCampaignButtonState = (campaign: any) => {
    if (!campaign) {
      return { text: "Iniciar", disabled: true };
    }

    const hasCurrent = hasCurrentSchedule(campaign);
    const hasUpcoming = hasUpcomingSchedule(campaign);
    const hasExpired = hasExpiredSchedule(campaign);
    const running = isCampaignRunning(campaign);

    if (running) {
      return { text: "Detener", disabled: false };
    }

    if (hasCurrent) {
      return { text: "Iniciar", disabled: false };
    }

    if (hasUpcoming) {
      return { text: "Programada", disabled: true };
    }

    if (hasExpired && !hasUpcoming) {
      return { text: "Finalizada", disabled: true };
    }

    if (!campaign.schedules || campaign.schedules.length === 0) {
      return { text: "Sin horarios", disabled: true };
    }

    return { text: "Iniciar", disabled: true };
  };

  const getEditDisabledReason = (campaign: CampaignFullResponse | null | undefined) => {
    if (!campaign) return "";

    const buttonState = getCampaignButtonState(campaign);

    if (buttonState.text === "Finalizada") {
      return "No se puede editar esta campaña porque ya ha finalizado.";
    }

    if (buttonState.text === "Detener") {
      return "No es posible editar mientras la campaña se encuentre en curso.";
    }

    return "";
  };
  const { text: buttonText, disabled: buttonDisabled } =
    getCampaignButtonState(selectedCampaign);

  const showCounter = (campaign: any) =>
    campaign &&
    campaign.autoStart &&
    campaign.schedules?.some((h: any) =>
      getScheduleStatus(h.startDateTime, h.endDateTime) === "current"
    );

  const isEditNextDisabled = (() => {
    switch (editActiveStep) {
      case -1: {
        const editHorariosInvalidos =
          !editHorarios.length ||
          editHorarios.some(h =>
            !h.start ||
            !h.end ||
            h.end <= h.start
          );

        return (
          editCampaignName.trim() === '' ||
          isEditNameInvalid ||
          editHorariosInvalidos
        );
      }
      default:
        return false;
    }
  })();

  useEffect(() => {
    if (!excelData.length || !selectedVariables.length || !columns.length) {
      setSampleData({});
      return;
    }

    const dataRowIndex = omitHeaders ? 0 : 1;

    if (excelData.length <= dataRowIndex) {
      setSampleData({});
      return;
    }

    const row = excelData[dataRowIndex] as any[];
    const sample: Record<string, string> = {};

    selectedVariables.forEach((colName) => {
      const colIndex = columns.indexOf(colName);
      if (colIndex >= 0 && row[colIndex] !== undefined && row[colIndex] !== null) {
        sample[colName] = String(row[colIndex]);
      }
    });

    setSampleData(sample);
  }, [excelData, selectedVariables, columns, omitHeaders]);

  const MAX_CAMPAIGNS = 200;
  const isLimitReached = campaigns.length >= MAX_CAMPAIGNS;
  const campaignMenu = menuIndex !== null ? filteredCampaigns[menuIndex] : null;
  const editDisabledReason = getEditDisabledReason(campaignMenu);

  const STATUS_CONFIG = {
    inProcess: {
      key: "inProcess",
      label: "Enviados",
      tooltipLabel: "Mensaje en proceso.",
      color: "#9674BF",
    },
    delivered: {
      key: "delivered",
      label: "Entregados",
      tooltipLabel: "Exitoso. Descuenta 1 crédito.",
      color: "#D9A93D",
    },
    notDelivered: {
      key: "notDelivered",
      label: "No entregado",
      tooltipLabel: "Por el carrier / Se envió al carrier pero éste no pudo entregarlo. Descuenta 1 crédito.",
      color: "#18ACED",
    },
    notSent: {
      key: "notSent",
      label: "No enviado",
      tooltipLabel: "Por falta de carrier / no hubo un carrier disponible para enviarlo. No descuenta crédito.",
      color: "#FB8FB8",
    },
    failed: {
      key: "failed",
      label: "Fallido",
      tooltipLabel: "Falla en el envío al carrier: se intentó enviar al carrier pero hubo un error. No descuenta crédito.",
      color: "#9B9295",
    },
    exception: {
      key: "exception",
      label: "Excepción",
      tooltipLabel: "Excepción no controlada en el sistema. No descuenta crédito.",
      color: "#6EB139",
    },
  };

  const formatCompactCount = (value: number) => {
    if (value >= 1000000) {
      const formatted = (value / 1000000).toFixed(1).replace(".0", "");
      return `${formatted} M`;
    }

    if (value >= 1000) {
      const formatted = (value / 1000).toFixed(1).replace(".0", "");
      return `${formatted} k`;
    }

    return value.toLocaleString("es-MX");
  };

  const chartData = [
    {
      key: STATUS_CONFIG.inProcess.key,
      label: STATUS_CONFIG.inProcess.label,
      tooltipLabel: STATUS_CONFIG.inProcess.tooltipLabel,
      value: selectedCampaign?.inProcessCount ?? 0,
      percentage: getRatePercent(selectedCampaign?.inProcessCount ?? 0),
      fill: STATUS_CONFIG.inProcess.color,
    },
    {
      key: STATUS_CONFIG.delivered.key,
      label: STATUS_CONFIG.delivered.label,
      tooltipLabel: STATUS_CONFIG.delivered.tooltipLabel,
      value: selectedCampaign?.deliveredCount ?? 0,
      percentage: getRatePercent(selectedCampaign?.deliveredCount ?? 0),
      fill: STATUS_CONFIG.delivered.color,
    },
    {
      key: STATUS_CONFIG.notDelivered.key,
      label: STATUS_CONFIG.notDelivered.label,
      tooltipLabel: STATUS_CONFIG.notDelivered.tooltipLabel,
      value: selectedCampaign?.notDeliveredCount ?? 0,
      percentage: getRatePercent(selectedCampaign?.notDeliveredCount ?? 0),
      fill: STATUS_CONFIG.notDelivered.color,
    },
    {
      key: STATUS_CONFIG.notSent.key,
      label: STATUS_CONFIG.notSent.label,
      tooltipLabel: STATUS_CONFIG.notSent.tooltipLabel,
      value: selectedCampaign?.notSentCount ?? 0,
      percentage: getRatePercent(selectedCampaign?.notSentCount ?? 0),
      fill: STATUS_CONFIG.notSent.color,
    },
    {
      key: STATUS_CONFIG.failed.key,
      label: STATUS_CONFIG.failed.label,
      tooltipLabel: STATUS_CONFIG.failed.tooltipLabel,
      value: selectedCampaign?.failedCount ?? 0,
      percentage: getRatePercent(selectedCampaign?.failedCount ?? 0),
      fill: STATUS_CONFIG.failed.color,
    },
    {
      key: STATUS_CONFIG.exception.key,
      label: STATUS_CONFIG.exception.label,
      tooltipLabel: STATUS_CONFIG.exception.tooltipLabel,
      value: selectedCampaign?.exceptionCount ?? 0,
      percentage: getRatePercent(selectedCampaign?.exceptionCount ?? 0),
      fill: STATUS_CONFIG.exception.color,
    },
  ];

  const topCards = chartData.map((item) => ({
    label: item.label,
    value: `${item.percentage}%`,
    color: item.fill,
    tooltip: item.tooltipLabel,
  }));

  const CustomBarTooltip = ({ active, payload }: any) => {
    if (!active || !payload || !payload.length) return null;

    const item = payload[0]?.payload;
    if (!item) return null;

    return (
      <Box
        sx={{
          position: "relative",
          background: "#2F2A2D",
          color: "#FFFFFF",
          borderRadius: "10px",
          padding: "8px 14px",
          boxShadow: "0px 8px 18px rgba(0,0,0,0.25)",
          textAlign: "center",
          minWidth: "150px",
          maxWidth: "190px",
          fontFamily: "Poppins, sans-serif",
          "&::after": {
            content: '\"\"',
            position: "absolute",
            left: "50%",
            bottom: "-8px",
            transform: "translateX(-50%)",
            width: 0,
            height: 0,
            borderLeft: "8px solid transparent",
            borderRight: "8px solid transparent",
            borderTop: "8px solid #2F2A2D",
          },
        }}
      >
        <Typography
          sx={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "14px",
            fontWeight: 600,
            lineHeight: "18px",
            color: "#FFFFFF",
            mb: "2px",
          }}
        >
          {Number(item.value ?? 0).toLocaleString("es-MX")}
        </Typography>

        <Typography
          sx={{
            fontFamily: "Poppins, sans-serif",
            fontSize: "12px",
            fontWeight: 400,
            lineHeight: "16px",
            color: "#FFFFFF",
            whiteSpace: "nowrap",
          }}
        >
          {item.label} {item.percentage}%
        </Typography>
      </Box>
    );
  };

  return (

    <Box p={3}
      sx={{
        width: "100%",

        mx: "auto",

        px: {
          sm: 2,
          md: 3,
          lg: 3,
        },

        pt: {
          sm: 2,
          md: 3,
        },

        height: "calc(100vh - 110px)",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        boxSizing: "border-box",
        marginTop: "-80px",

      }}
    >
      <Joyride
        steps={campaignTourSteps}
        run={runCampaignTour}
        continuous
        onEvent={handleCampaignJoyrideEvent}
        locale={{
          skip: 'SALTAR',
          next: '>',
          back: '‹',
          last: 'ENTENDIDO',
          close: 'CERRAR',
        }}
        options={{
          primaryColor: '#833A53',
          zIndex: 10000,
          buttons: ['skip', 'back', 'primary'] as const,
        }}
        styles={{
          ...joyrideBaseStyles,
          tooltip: {
            background: '#FFFFFF 0% 0% no-repeat padding-box',
            boxShadow: '0px 8px 16px #00131F3D',
            opacity: 1,
            borderRadius: '8px',
            padding: '20px',
            width: '350px',
          },
          arrow: {
            color: '#FFFFFF',
          },
          tooltipContainer: {
            textAlign: 'left',
          },
          tooltipTitle: {
            width: '100%',
            marginBottom: '14px',
          },
          tooltipContent: {
            padding: 0,
          },
          buttonBack: {
            backgroundColor: '#FFFFFF',
            border: '1px solid #D9D9D9',
            borderRadius: '50%',

            width: '40px',
            height: '40px',

            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',

            color: '#7A6F73',
            fontSize: '28px',
            marginRight: '90px'
          },
          buttonSkip: joyrideActionButtonStyle,
          //buttonPrimary: joyrideActionButtonStyle,
          //buttonBack: joyrideActionButtonStyle,
        }}
      />
      {loadingPage && (
        <Box sx={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(255, 255, 255, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999
        }}>
          <Box
            sx={{
              position: "relative",
              width: 80,
              height: 80
            }}
          >
            {/* Spinner base */}
            <img
              src={SpinnerBottom}
              alt="loading-base"
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0
              }}
            />

            {/* Spinner que gira */}
            <img
              src={SpinnerTop}
              alt="loading-top"
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                top: 0,
                left: 0,
                animation: "spin 1s linear infinite"
              }}
            />
          </Box>
          <style>{`
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `}</style>
        </Box>
      )}

      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <IconButton
          onClick={() => navigate('/')} sx={{ p: 0, mr: 1 }}>
          <img
            src={ArrowBackIosNewIcon}
            alt="Regresar"
            style={{
              width: 24,
              height: 24,
              transform: 'rotate(270deg)',
              display: 'block',
            }}
          />
        </IconButton>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 500,
            color: '#330F1B',
            fontFamily: 'Poppins',
            fontSize: '26px',
          }}
        >
          {/* Título que ya tengas, como "Campañas" */}
          Campañas
        </Typography>
      </Box>

      <Box sx={{ marginLeft: "32px", display: "flex", flexDirection: "column", flex: 1, minHeight: 0, overflow: "hidden" }}>
        <Divider sx={{ marginBottom: "17px", marginTop: "16px" }} />
        <Grid container spacing={2} sx={{ flex: 1, minHeight: 0, height: 0, overflow: "hidden", flexWrap: "nowrap" }}>
          {/* Listado de campañas */}

          <Grid item sx={{ display: 'flex', }}>
            <Box sx={{ display: "flex", }}>
              {/* Panel de campañas */}
              {panelAbierto && (
                <Paper
                  sx={{
                    padding: "15px",
                    borderRadius: "8px 0 0 8px",
                    width: "370px",
                    height: "100%",
                    minHeight: 0,
                    maxHeight: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <Box className="tour-campaign-actions"
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "279px",
                        marginBottom: "4px", marginLeft: "25px"
                      }}
                    >
                      <Typography
                        variant="h6"
                        sx={{
                          textAlign: "left",
                          fontFamily: "Poppins",
                          letterSpacing: "0px",
                          color: "#330F1B",
                          opacity: 1,
                          fontSize: "18px",
                        }}
                      >
                        Listado de campañas
                      </Typography>
                      <Tooltip
                        title={
                          isLimitReached
                            ? "Has alcanzado el límite de 200 campañas. Elimina una para poder crear una nueva."
                            : "Crear"
                        }
                        arrow
                        placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "#000000",
                              color: "#CCC3C3",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.7)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "#000000"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: "offset",
                              options: {
                                offset: [0, -15]
                              }
                            }
                          ]
                        }}
                      >
                        <span>
                          <IconButton
                            onClick={handleOpenModal}
                            disabled={isLimitReached || !canCreateDeleteCampaigns}
                            sx={{
                              opacity: isLimitReached || !canCreateDeleteCampaigns ? 0.5 : 1,
                              cursor: isLimitReached || !canCreateDeleteCampaigns ? "not-allowed" : "pointer"
                            }}
                          >
                            <img
                              src={iconplus}
                              alt="Agregar"
                              style={{ width: "20px", height: "20px" }}
                            />
                          </IconButton>
                        </span>
                      </Tooltip>
                    </Box>

                    <Box
                      display="flex"
                      alignItems="center"
                      mb={"4px"}
                      mt={"12px"}
                      sx={{
                        border: Serchterm ? "1px solid #7B354D" : "1px solid #9B9295",
                        borderRadius: "4px",
                        px: 2,
                        py: 1,
                        width: "279px",
                        height: "40px", ml: 3.1
                      }}
                    >
                      <img
                        src={Serchterm ? Iconseachred : seachicon}
                        alt="Buscar"
                        style={{ marginRight: 8, width: 24 }}
                      />
                      <input
                        type="text"
                        placeholder="Buscar"
                        value={Serchterm}
                        onChange={handleSearch2}
                        autoFocus
                        onKeyDown={(e) => e.stopPropagation()}
                        style={{
                          border: "none",
                          outline: "none",
                          width: "100%",
                          fontSize: "16px",
                          fontFamily: "Poppins",
                          color: Serchterm ? "#7B354D" : "#9B9295",
                          backgroundColor: "transparent",
                        }}
                      />
                      {Serchterm && (
                        <img
                          src={iconclose}
                          alt="Limpiar búsqueda"
                          onClick={() => {
                            setSerchterm('');
                          }}
                          style={{ marginLeft: 8, width: 24, height: 24, cursor: 'pointer' }}
                        />

                      )}
                    </Box>

                    <Select
                      value={campaignFilter}
                      onChange={(e) => setCampaignFilter(e.target.value as 'todas' | 'encendidas' | 'detenidas')}
                      fullWidth
                      size="small"
                      displayEmpty
                      sx={{
                        marginTop: "10px",
                        width: "279px", marginLeft: "25px",
                        marginBottom: "10px",
                        textAlign: "left",
                        fontFamily: "Poppins, sans-serif",
                        letterSpacing: "0px",
                        color: "#645E60",
                        opacity: 1,
                        fontSize: "12px",
                      }}
                      renderValue={(selected) =>
                        selected && typeof selected === "string" ? selected : (
                          <span style={{ fontStyle: "normal" }}>Seleccionar estatus</span>
                        )
                      }
                      MenuProps={{
                        PaperProps: {
                          sx: {
                            borderColor: "#9B9295",
                            borderBottomLeftRadius: "14px",
                            borderBottomRightRadius: "14px",
                          }
                        }
                      }}
                    >
                      <MenuItem sx={{
                        marginTop: "5px",
                        marginBottom: "5px",
                        textAlign: "left",
                        fontFamily: "Poppins",
                        letterSpacing: "0px",
                        color: "#645E60",
                        opacity: 1,
                        fontSize: "12px",
                        "&:hover": {
                          backgroundColor: "#F2EBED"
                        }
                      }} value="todas">Todos</MenuItem>

                      <MenuItem sx={{
                        marginTop: "5px",
                        marginBottom: "5px",
                        textAlign: "left",
                        fontFamily: "Poppins",
                        letterSpacing: "0px",
                        color: "#645E60",
                        opacity: 1,
                        fontSize: "12px",
                        "&:hover": {
                          backgroundColor: "#F2EBED"
                        }
                      }} value="encendidas">Campañas encendidas</MenuItem>

                      <MenuItem sx={{
                        marginTop: "5px",
                        marginBottom: "5px",
                        textAlign: "left",
                        fontFamily: "Poppins",
                        letterSpacing: "0px",
                        color: "#645E60",
                        opacity: 1,
                        fontSize: "12px",
                        "&:hover": {
                          backgroundColor: "#F2EBED"
                        }
                      }} value="detenidas">Campañas detenidas</MenuItem>
                    </Select>
                  </Box>

                  {filteredCampaigns.length > 0 && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px", marginLeft: "8px", }}>
                      <Checkbox
                        checked={selectedCampaigns.length === filteredCampaigns.length && filteredCampaigns.length > 0}
                        indeterminate={
                          selectedCampaigns.length > 0 &&
                          selectedCampaigns.length < filteredCampaigns.length
                        }
                        onChange={() => {
                          if (selectedCampaigns.length === 0) {
                            setSelectedCampaigns(filteredCampaigns.map((_, index) => index));
                          } else {
                            setSelectedCampaigns([]);
                          }
                        }}
                        icon={
                          <Box
                            sx={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "4px",
                              border: "2px solid #8F4D63",
                            }}
                          />
                        }
                        checkedIcon={
                          <Box
                            sx={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "4px",
                              border: "2px solid #8F4D63",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src={IconCheckBox1}
                              alt="Seleccionado"
                              style={{ width: '24px', height: '24px' }}
                            />
                          </Box>
                        }
                        indeterminateIcon={
                          <Box
                            sx={{
                              width: "20px",
                              height: "20px",
                              borderRadius: "4px",
                              border: "2px solid #8F4D63",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <img
                              src={IconCheckBox2}
                              alt="Indeterminado"
                              style={{ width: '24px', height: '24px' }}
                            />
                          </Box>
                        }
                      />

                      <Tooltip title="Eliminar" arrow placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "rgba(0, 0, 0, 0.8)",
                              color: "#DEDADA",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "rgba(0, 0, 0, 0.8)"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: 'offset',
                              options: {
                                offset: [-0, -10] // [h,v]
                              }
                            }
                          ]
                        }}
                      >
                        <IconButton
                          onClick={() => {
                            if (!canCreateDeleteCampaigns || selectedCampaigns.length === 0) return;
                            setCampaignToDelete(null);
                            setOpenDeleteModal(true);
                          }}
                          disabled={!canCreateDeleteCampaigns || selectedCampaigns.length === 0}>
                          <Box
                            component="img"
                            src={IconTrash}
                            alt="Eliminar"
                            sx={{ width: 24, height: 24, cursor: "pointer", opacity: 0.6, }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Box>

                  )}
                  <List className="tour-campaign-results" sx={{ overflowY: "auto", flexGrow: 1, overflowX: "hidden" }}>
                    {filteredCampaigns.length === 0 ? (
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px', textAlign: 'center' }}>
                        <Box component="img" src={BoxEmpty} alt="Caja Vacía" sx={{ width: '200px', height: 'auto', marginTop: '30px' }} />
                        <Typography sx={{ marginTop: '10px', color: '#8F4D63', fontWeight: '500', fontFamily: 'Poppins' }}>
                          Añadir una campaña para < br />
                          comenzar
                        </Typography>
                      </Box>
                    ) : (
                      filteredCampaigns
                        .map((campaign, index) => {
                          const isSelected = selectedCampaigns.includes(index);
                          const isPinned = pinnedCampaignIds.includes(campaign.id);
                          const progreso = campaign.numeroInicial > 0
                            ? Math.round((campaign.numeroActual / campaign.numeroInicial) * 100)
                            : 0;
                          return (
                            <ListItem key={index}
                              onClick={() => handleSelectCampaign(campaign)}
                              sx={{
                                background: "#FFFFFF",
                                backgroundColor:
                                  selectedCampaign?.id === campaign.id
                                    ? "#F2EBEDCC"
                                    : isSelected
                                      ? "rgba(209, 119, 154, 0.15)"
                                      : "#FFFFFF",
                                border: "1px solid #AE78884D",
                                opacity: 1,
                                width: "100%",
                                height: "73px",
                                borderRadius: "8px",
                                marginBottom: "8px",
                                padding: "10px",
                                display: "flex",
                                flexDirection: "column",
                                transition: "background-color 0.3s",
                                "&:hover": {
                                  backgroundColor: "#F2EBEDCC"
                                }
                              }}>

                              <Box sx={{ display: "flex", alignItems: "center", width: "100%", justifyContent: "space-between" }}>
                                <Box sx={{ marginTop: "-5px", display: "flex", alignItems: "center" }}>
                                  <Checkbox
                                    checked={isSelected}
                                    onChange={() => {
                                      setSelectedCampaigns(prev =>
                                        isSelected ? prev.filter(i => i !== index) : [...prev, index]
                                      );
                                    }}
                                    icon={
                                      <Box
                                        sx={{
                                          width: "20px",
                                          height: "20px",
                                          borderRadius: "4px",
                                          border: "2px solid #8F4D63",
                                        }}
                                      />
                                    }
                                    checkedIcon={
                                      <Box
                                        sx={{
                                          width: "20px",
                                          height: "20px",
                                          borderRadius: "4px",
                                          border: "2px solid #8F4D63",
                                          display: "flex",
                                          alignItems: "center",
                                          justifyContent: "center",
                                        }}
                                      >
                                        <img
                                          src={IconCheckBox1}
                                          alt="Seleccionado"
                                          style={{ width: '24px', height: '24px' }}
                                        />
                                      </Box>
                                    }
                                    sx={{
                                      color: "#8F4D63",
                                      "&.Mui-checked": { color: "#8F4D63" },
                                      alignSelf: "flex-start",
                                    }}
                                  />

                                  <img src={smsico} alt="SMS"
                                    style={{
                                      width: "18px",
                                      height: "18px",
                                      marginRight: "8px",
                                      color: isSelected ? "#8E5065" : "#574B4F",
                                    }} />
                                  <Typography sx={{
                                    fontSize: "12px",
                                    fontWeight: "500",
                                    fontFamily: "Poppins",
                                    color: isSelected ? "#8E5065" : "#574B4F",
                                    marginBottom: "6px"
                                  }}
                                  >
                                    {campaign.name}
                                  </Typography>
                                </Box>
                                <IconButton
                                  onClick={(e) => handleMenuClick(e, index)}
                                  sx={{
                                    position: "absolute",
                                    top: "30px",
                                    right: "30px",
                                    height: "24px",
                                    width: "24px",
                                    padding: 0
                                  }}
                                >
                                  <MoreVertIcon sx={{ color: "#6C3A52" }} />
                                </IconButton>
                                <IconButton
                                  onClick={() => {
                                    handleSelectCampaign(campaign);
                                  }}
                                  sx={{ padding: 0 }}
                                >
                                  <PushPinIcon
                                    onClick={() => handleTogglePinCampaign(campaign.id)}
                                    sx={{
                                      color: isPinned ? "#8E5065" : "#574B4F",
                                      fontSize: "20px",
                                      transform: isPinned ? "rotate(45deg)" : "none",
                                      transition: "transform 0.3s ease, color 0.3s ease",
                                      cursor: "pointer"
                                    }}
                                  />
                                </IconButton>
                              </Box>
                              <Box sx={{ width: "65%", backgroundColor: "#E0E0E0", borderRadius: "6px", height: "10px", position: "relative", marginBottom: "10px", marginX: "auto" }}>
                                <Box sx={{
                                  width: `${Math.min(progreso, 100)}%`,
                                  backgroundColor: "#AE7888",
                                  borderRadius: "3px",
                                  height: "8px",
                                  position: "absolute",
                                  marginTop: "-9px",
                                }} />
                              </Box>
                              <Box sx={{ display: "flex", justifyContent: "flex-start", alignItems: "center", width: "100%", marginTop: "0px", paddingLeft: "45px" }}>
                                <Typography sx={{ fontSize: "12px", fontWeight: "600", marginLeft: "7px", marginTop: "-7px", color: isSelected ? "#8E5065" : "#574B4F" }}>{Math.round(progreso)}%</Typography>
                                <Typography sx={{ fontSize: "12px", marginTop: "-7px", marginLeft: "7px", color: isSelected ? "#8E5065" : "#574B4F", fontFamily: "Poppins" }}>{campaign.numeroActual}/{campaign.numeroInicial}</Typography>
                              </Box>
                            </ListItem>
                          );
                        })
                    )}
                  </List>
                </Paper>
              )}
              <IconButton
                onClick={() => setPanelAbierto(!panelAbierto)}
                sx={{
                  height: "100%",
                  minHeight: 0,
                  maxHeight: "100%",
                  width: "30px",
                  borderRadius: "0 8px 8px 0",
                  borderLeft: "1px solid #D6D6D6",
                  backgroundColor: "#FFFFFF",
                  '&:hover': { backgroundColor: "#FFFFFF" },
                  paddingX: "10px"
                }}
              >
                <Typography sx={{
                  fontSize: "20px",
                  transform: panelAbierto ? "rotate(0deg)" : "rotate(180deg)",
                  transition: "transform 0.3s"
                }}
                >
                  ❮
                </Typography>
              </IconButton>
            </Box>
          </Grid>


          {/* Visualización de campaña */}
          {filteredCampaigns.length > 0 && (
            <Grid
              item
              xs
              sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                minHeight: 0,
                overflow: "hidden",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1, flexShrink: 0 }}>

                <Typography
                  variant="h6"
                  sx={{
                    textAlign: "left",
                    fontFamily: "Poppins",
                    letterSpacing: "0px",
                    color: "#330F1B",
                    opacity: 1,
                    fontSize: "18px",
                  }}
                >
                  Visualización
                </Typography>
                <Tooltip title="Añadir información" arrow placement="top"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                        color: "#CCC3C3",
                        fontFamily: "Poppins, sans-serif",
                        fontSize: "12px",
                        padding: "6px 8px",
                        borderRadius: "8px",
                        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                      }
                    },
                    arrow: {
                      sx: {
                        color: "rgba(0, 0, 0, 0.8)"
                      }
                    }
                  }}
                  PopperProps={{
                    modifiers: [
                      {
                        name: "offset",
                        options: { offset: [-18, -6] }
                      },
                    ],
                  }}
                >
                  <IconButton
                    onClick={() => setOpenInfoModal(true)}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: '1px solid #CCCFD2',
                      borderRadius: '8px',
                      color: '#8F4D63',
                      background: '#FFFFFF',
                      marginRight: "10px"
                    }}
                  >
                    <img src={welcome} alt="Welcome" style={{ width: '24px', height: '24px' }} />
                  </IconButton>
                </Tooltip>
              </Box>

              <Box
                sx={{
                  flex: 1,
                  minHeight: 0,
                  maxHeight: "100%",
                  overflowY: "auto",
                  pr: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,

                }}
              >
                <Paper sx={{ padding: "10px", marginTop: "10px", borderRadius: "10px", width: "100%", maxWidth: "100%", height: "auto" }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <img alt="IconSMS" src={IconSMS}
                        style={{ width: 35, height: 20, marginRight: "10px" }}
                      />
                      <Typography
                        variant="subtitle1"
                        sx={{
                          textAlign: "left",
                          fontFamily: "Poppins",
                          letterSpacing: "0px",
                          color: "#574B4F",
                          opacity: 1,
                          fontSize: "18px",
                        }}
                      >
                        {selectedCampaign?.name}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <IconButton onClick={(e) => {
                        setAnchorEl(e.currentTarget);
                        setMenuIndex(-1);
                      }}>
                        <MoreVertIcon sx={{ color: "#574B4F", fontSize: "20px" }} />
                      </IconButton>

                      <PushPinIcon sx={{ color: "#6C3A52", fontSize: "20px", cursor: "pointer" }} />
                    </Box>
                  </Box>

                  <Box
                    sx={{
                      border: "1px solid #D6CED2",
                      borderRadius: "10px",
                      opacity: 1,
                      width: "100%", height: "auto",
                      padding: "12px",
                      marginTop: "10px",
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography sx={{ fontFamily: "Poppins" }}>
                        Progreso: <span style={{ color: "#8F4D63" }}>Completada al {progresoCampaña}%</span>
                      </Typography>
                      {showCounter(selectedCampaign) && (
                        <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                          <AccessTimeIcon sx={{ fontSize: "16px" }} />
                          <Typography sx={{ fontFamily: "Poppins", opacity: 0.7, fontSize: "14px" }}>
                            {elapsedTime}
                          </Typography>
                        </Box>
                      )}

                      <Box sx={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        {/* <AutorenewIcon sx={{ fontSize: "16px" }} /> */}
                        <Typography>{selectedCampaign?.recycleCount ?? 0}</Typography>
                      </Box>
                    </Box>

                    <LinearProgress
                      variant="determinate"
                      value={progresoCampaña}
                      sx={{
                        marginTop: "8px",
                        height: "12px",
                        borderRadius: "6px",
                        backgroundColor: "#E0E0E0",
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: "#AE7888"
                        }
                      }}
                    />              <Box sx={{ display: "flex", justifyContent: "space-between", marginTop: "8px" }}>
                      <Typography sx={{ fontSize: "12px", fontFamily: "Poppins", opacity: 0.7, textAlign: "center" }}>
                        Registros <br />procesados:<br />
                        <Box component="span" sx={{ fontSize: "24px", fontWeight: "bold", color: "#574B4F" }}>
                          {selectedCampaign?.numeroActual}
                        </Box>
                      </Typography>
                      <Typography sx={{ fontSize: "12px", fontFamily: "Poppins", opacity: 0.7, textAlign: "center" }}>
                        Registros <br />fuera de horario:<br />
                        <Box component="span" sx={{ fontSize: "24px", fontWeight: "bold", color: "#574B4F" }}>
                          {selectedCampaign?.outOfScheduleRecords ?? 0}
                        </Box>
                      </Typography>
                      <Typography sx={{ fontSize: "12px", fontFamily: "Poppins", opacity: 0.7, textAlign: "center" }}>
                        Registros <br />bloqueados:<br />
                        <Box component="span" sx={{ fontSize: "24px", fontWeight: "bold", color: "#574B4F", }}>
                          {selectedCampaign?.blockedRecords ?? 0}
                        </Box>
                      </Typography>
                      <Typography sx={{ fontSize: "12px", fontFamily: "Poppins", opacity: 0.7, textAlign: "center" }}>
                        Total de <br />registros:<br />
                        <Box component="span" sx={{ fontSize: "24px", fontWeight: "bold", color: "#574B4F" }}>
                          {selectedCampaign?.numeroInicial ?? "0"}
                        </Box>
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: "flex", justifyContent: "right", marginTop: "8px" }}>
                    <MainButton
                      text={buttonText}
                      disabled={buttonDisabled || !canStartStopCampaigns}
                      onClick={() => selectedCampaign && handleStartCampaign(selectedCampaign)}
                    />

                  </Box>


                </Paper>

                {/* Paper Horarios */}
                {infoChecks["Horarios"] && (
                  <Paper sx={{ padding: "10px", marginTop: "10px", borderRadius: "10px", width: "100%", height: "auto" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="subtitle1" sx={{ fontFamily: "Poppins", marginLeft: "10px" }}>
                        Horarios
                      </Typography>
                      <Tooltip title="Cerrar" arrow placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "#000000",
                              color: "#CCC3C3",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.7)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "#000000"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: 'offset',
                              options: {
                                offset: [0, -15]
                              }
                            }
                          ]
                        }}
                      >
                        <IconButton onClick={() => handleCloseSection("schedules")}>
                          <CloseIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Box sx={{ display: "flex", gap: "16px", paddingLeft: "10px", paddingTop: "4px" }}>
                      {[
                        { label: "Vencido", color: "#B0B0B0" },
                        { label: "Vigente", color: "#5CB85C" },
                        { label: "Próximo", color: "#E38C28" }
                      ].map((item, index) => (
                        <Box key={index} sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Box
                            sx={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              backgroundColor: item.color
                            }}
                          />
                          <Typography sx={{ fontSize: "14px", fontFamily: "Poppins", color: "#574B4F" }}>
                            {item.label}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                    <Box sx={{
                      padding: "10px",
                      marginTop: "10px",
                      borderRadius: "10px",
                      width: "100%px",
                      height: "auto",
                      backgroundColor: "#D6D6D64D"
                    }}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 0 }}>
                        {['expired', 'current', 'upcoming'].map((status) => {
                          const colorMap = {
                            expired: '#B4ACAC',
                            current: '#5CB85C',
                            upcoming: '#E38C28'
                          };

                          const horariosFiltrados = selectedCampaign?.schedules.filter(
                            h => getScheduleStatus(h.startDateTime, h.endDateTime) === status
                          ) || [];

                          return (
                            <Box key={status} sx={{ flex: 1, px: 1 }}>
                              {horariosFiltrados.map((horario, index) => {
                                const start = new Date(horario.startDateTime);
                                const end = new Date(horario.endDateTime);
                                const sameDay = start.toDateString() === end.toDateString();

                                const formatted = sameDay
                                  ? `${start.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }).toUpperCase()}, ${start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}–${end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                                  : `${start.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }).toUpperCase()}–${end.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }).toUpperCase()}, ${start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}–${end.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;

                                return (
                                  <Typography
                                    key={index}
                                    sx={{
                                      color: colorMap[status as keyof typeof colorMap],
                                      fontFamily: 'Poppins',
                                      fontSize: '12px',
                                      mb: 1,
                                    }}
                                  >
                                    {formatted}
                                  </Typography>
                                );
                              })}
                            </Box>
                          );
                        })}
                      </Box>
                    </Box>

                  </Paper>
                )}

                {/*Paper Mensaje*/}
                {infoChecks["Prueba de envío de mensaje"] && (
                  <Paper
                    sx={{
                      padding: "10px",
                      marginTop: "10px",
                      borderRadius: "10px",
                      width: "100%",
                      height: "auto"
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                      <Typography variant="subtitle1" sx={{ fontFamily: "Poppins", marginLeft: "10px" }}>
                        Mensaje
                      </Typography>
                      <Tooltip title="Cerrar" arrow placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "#000000",
                              color: "#CCC3C3",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.7)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "#000000"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: 'offset',
                              options: {
                                offset: [0, -15]
                              }
                            }
                          ]
                        }}
                      >
                        <IconButton onClick={() => handleCloseSection("testsend")}>
                          <CloseIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Box
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '14px',
                        color: '#574B4F',
                        backgroundColor: '#F3F1F1',
                        padding: '12px 16px',
                        borderRadius: '8px',
                        whiteSpace: 'pre-wrap',
                        wordBreak: 'break-word',
                        overflowWrap: 'break-word',
                        maxWidth: '100%',
                      }}

                    >
                      <Typography sx={{ textAlign: "left", fontFamily: "Poppins", fontSize: "14px", color: "#574B4F" }}>
                        {selectedCampaign?.message}
                      </Typography>
                    </Box>

                    <Divider sx={{ marginY: "15px" }} />

                    <Paper
                      sx={{
                        padding: "10px",
                        marginTop: "15px",
                        borderRadius: "10px",
                        width: "100%",
                        height: "auto",
                        boxShadow: "none"
                      }}
                    >
                      <Typography variant="subtitle1" sx={{ fontFamily: "Poppins", marginBottom: "5px" }}>
                        Prueba de envío
                      </Typography>
                      <Box
                        sx={{
                          padding: "16px",
                          marginTop: "10px",
                          borderRadius: "10px",
                          backgroundColor: "#FFFFFF"
                        }}
                      >
                        <Box sx={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                          <Box sx={{ flex: 1 }}>
                            <Typography
                              sx={{
                                fontFamily: "Poppins",
                                fontSize: "14px",
                                color: "#574B4F",
                                marginBottom: "6px"
                              }}
                            >
                              Teléfono
                            </Typography>
                            <TextField
                              fullWidth
                              value={phone}
                              onChange={(e) => {
                                const onlyNumbers = e.target.value.replace(/\D/g, "");
                                setPhone(onlyNumbers);
                                setError(!validatePhone(onlyNumbers));
                              }}
                              error={error}
                              helperText={error ? "Número inválido" : ""}
                              placeholder="5255"
                              inputProps={{
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                                maxLength: 12
                              }}
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end">
                                    <Tooltip
                                      title={
                                        <Box
                                          sx={{
                                            backgroundColor: "#FFFFFF",
                                            borderRadius: "8px",
                                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                                            padding: "8px 12px",
                                            fontSize: "14px",
                                            fontFamily: "Poppins",
                                            color: "#574B4F",
                                            whiteSpace: "pre-line",
                                            transform: "translate(2px, -15px)",
                                            borderColor: "#00131F3D",
                                            borderStyle: "solid",
                                            borderWidth: "1px"
                                          }}
                                        >
                                          <>
                                            • Solo caracteres numéricos<br />
                                            • El teléfono debe incluir<br />
                                            el código del país
                                          </>
                                        </Box>
                                      }
                                      placement="bottom-end"
                                      componentsProps={{
                                        tooltip: {
                                          sx: {
                                            backgroundColor: "transparent",
                                            padding: 0,

                                          },
                                        },
                                      }}
                                    >
                                      <img src={infoicon} alt="info" style={{ width: 24, height: 24 }} />
                                    </Tooltip>
                                  </InputAdornment>

                                )
                              }}
                              sx={{
                                backgroundColor: "#FFFFFF",
                                borderRadius: "4px",
                                "& .MuiInputBase-input": {
                                  fontFamily: "Poppins, sans-serif"
                                },
                                "& .MuiFormHelperText-root": {
                                  fontFamily: "Poppins, sans-serif",
                                  backgroundColor: "#FFFFFF",
                                  padding: "4px 8px",
                                  borderRadius: "4px",
                                  margin: 0
                                }
                              }}
                            />
                          </Box>
                          <Box sx={{ marginTop: "38px" }}>
                            <MainButton
                              text="Enviar"
                              onClick={handleSend}
                              disabled={!canSendQuickTest}
                            />
                          </Box>

                        </Box>
                      </Box>
                    </Paper>
                  </Paper>
                )}

                {/*Paper Gestión de registros*/}
                {/*
                {infoChecks["Registros"] && (

                  <Paper sx={{ padding: "10px", marginTop: "10px", borderRadius: "10px", width: "100%", height: "auto" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                      <Typography variant="subtitle1" sx={{ fontFamily: "Poppins", marginLeft: "10px" }}>
                        Gestión de registros
                      </Typography>
                      <Tooltip title="Cerrar" arrow placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "#000000",
                              color: "#CCC3C3",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.7)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "#000000"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: 'offset',
                              options: {
                                offset: [0, -15]
                              }
                            }
                          ]
                        }}
                      >
                        <IconButton onClick={() => handleCloseSection("records")}>
                          <CloseIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontFamily: "Poppins, sans-serif", padding: "10px 8px", opacity: 0.8 }}>Tipo</TableCell>
                            <TableCell align="center" sx={{ fontFamily: "Poppins, sans-serif", opacity: 0.8, padding: "10px 8px", }}>Total</TableCell>
                            <TableCell align="center" sx={{ fontFamily: "Poppins, sans-serif", opacity: 0.8, padding: "10px 8px", }}>Porcentaje</TableCell>
                            <TableCell align="center" sx={{ fontFamily: "Poppins, sans-serif", opacity: 0.8, padding: "10px 8px", }}>Acción</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {[
                            {
                              tipo: "Fuera de horario",
                              total: selectedCampaign?.outOfScheduleRecords ?? 0
                            },
                            {
                              tipo: "Bloqueados",
                              total: selectedCampaign?.blockedRecords ?? 0
                            }
                          ].map((row, index) => (
                            <TableRow key={index}>
                              <TableCell sx={{ fontSize: "13px", fontFamily: "Poppins, sans-serif", padding: "6px 8px", opacity: 0.5 }}>
                                {row.tipo}
                              </TableCell>
                              <TableCell align="center" sx={{ fontFamily: "Poppins, sans-serif", padding: "2px 8px", opacity: 0.6 }}>
                                {row.total}
                              </TableCell>
                              <TableCell align="center" sx={{ fontFamily: "Poppins, sans-serif", padding: "2px 8px", opacity: 0.7 }}>
                                {getPercentage(row.total)}
                              </TableCell>
                              <TableCell align="center" sx={{ fontFamily: "Poppins, sans-serif", padding: "2px 8px", opacity: 0.6 }}>
                                <Tooltip title="Eliminar" arrow placement="top"
                                  disableHoverListener={true}
                                  componentsProps={{
                                    tooltip: {
                                      sx: {
                                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                                        color: "#DEDADA",
                                        fontFamily: "Poppins, sans-serif",
                                        fontSize: "12px",
                                        padding: "6px 8px",
                                        borderRadius: "8px",
                                      }
                                    },
                                    arrow: {
                                      sx: {
                                        color: "rgba(0, 0, 0, 0.8)"
                                      }
                                    }
                                  }}
                                  PopperProps={{
                                    modifiers: [
                                      {
                                        name: 'offset',
                                        options: {
                                          offset: [0, -7]
                                        }
                                      }
                                    ]
                                  }}
                                >
                                  <IconButton >
                                    <Box component="img" src={IconTrash} alt="Eliminar" sx={{ width: "25px", height: "25px", cursor: "pointer", opacity: 0.6 }} />
                                  </IconButton>
                                </Tooltip>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>

                      </Table>
                    </TableContainer>
                  </Paper>
                )}
*/}
                {/*Paper Resultados de envío*/}
                {infoChecks["Resultados de envío por día"] && (
                  <Paper sx={{ padding: "10px", marginTop: "25px", borderRadius: "10px", width: "100%", height: "auto" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                      <Typography variant="subtitle1" sx={{ fontFamily: "Poppins", marginLeft: "10px" }}>
                        Resultados de envío
                      </Typography>
                      <Tooltip title="Cerrar" arrow placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "#000000",
                              color: "#CCC3C3",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.7)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "#000000"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: 'offset',
                              options: {
                                offset: [0, -15]
                              }
                            }
                          ]
                        }}
                      >
                        <IconButton onClick={() => handleCloseSection("charts")}>
                          <CloseIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "10px",
                        border: "2px solid #F2F2F2",
                        borderRadius: "10px",
                        marginBottom: "20px",
                        gap: "12px",
                      }}
                    >
                      {topCards.map((item, index) => (
                        <Box key={index} sx={{ textAlign: "center", flex: 1 }}>
                          <Tooltip
                            placement="bottom-start"
                            arrow
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "#FFFFFF",
                                  color: "#574B4F",
                                  fontFamily: "Poppins, sans-serif",
                                  fontSize: "13px",
                                  padding: "8px 12px",
                                  borderRadius: "10px",
                                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.1)",
                                  maxWidth: 240,
                                  border: "1px solid #9B9295"
                                }
                              },
                              arrow: {
                                sx: {
                                  color: "#FFFFFF", opacity: 0
                                }
                              }
                            }}
                            PopperProps={{
                              modifiers: [
                                {
                                  name: 'offset',
                                  options: {
                                    offset: [-90, -15]
                                  }
                                }
                              ]
                            }}
                            title={
                              <Typography component="div" sx={{ fontFamily: "Poppins", fontSize: "14px", color: "#574B4F" }}>
                                {item.tooltip}
                              </Typography>
                            }
                          >
                            <img src={infoicon} width="24px" height="24px" style={{ cursor: "pointer" }} />
                          </Tooltip>

                          <Typography sx={{ fontSize: "18px", color: item.color, fontWeight: "500", fontFamily: "Poppins" }}>
                            {item.value}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: "14px",
                              color: "#9B9295",
                              fontWeight: "500",
                              fontFamily: "Poppins, sans-serif",
                              whiteSpace: "pre-line",
                              lineHeight: "16px"
                            }}
                          >
                            {item.label}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    <ResponsiveContainer width="100%" height={275}>
                      <BarChart data={chartData} margin={{ top: 35, right: 20, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical stroke="#D9D9D9" />
                        <XAxis
                          dataKey="label"
                          tick={{
                            fontFamily: 'Poppins',
                            fontSize: "12px",
                            fill: "#574B4F"
                          }}
                          axisLine={{ stroke: "#9B9295" }}
                          tickLine={false}
                        />
                        <YAxis
                          allowDecimals={false}
                          tick={{
                            fontFamily: 'Poppins',
                            fontSize: "12px",
                            fill: "#7E7477"
                          }}
                          axisLine={{ stroke: "#9B9295" }}
                          tickLine={false}
                        />

                        <RechartsTooltip
                          cursor={{ fill: "transparent" }}
                          content={<CustomBarTooltip />}
                          wrapperStyle={{
                            pointerEvents: "none",
                            marginLeft: "-65px",
                            marginTop: "-60px",
                          }}
                          allowEscapeViewBox={{ x: true, y: true }}
                          offset={12}
                        />

                        <Bar dataKey="value">
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </Paper>
                )}

                {/*Paper Mapa 
                {infoChecks["Mapa de concentración de mensajes"] && (
                  <Paper sx={{ padding: "10px", marginTop: "25px", borderRadius: "10px", width: "100%", height: "auto" }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                      <Typography variant="subtitle1" sx={{ fontFamily: "Poppins", marginLeft: "10px" }}>
                        Mapa de concentración de mensajes
                      </Typography>
                      <Tooltip title="Cerrar" arrow>
                        <IconButton onClick={() => setInfoChecks(prev => ({ ...prev, "Mapa de concentración de mensajes": false }))}>
                          <CloseIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <MapChart enviadosData={stateMessageCounts} respondidosData={stateRespondedCounts} />


                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "10px",
                        marginTop: "-5px",
                      }}
                    >
                      <Typography sx={{ fontSize: "14px", color: "#7C7C7C" }}>–</Typography>
                      <Box
                        sx={{
                          width: "200px",
                          height: "12px",
                          borderRadius: "6px",
                          background: "linear-gradient(to right, #E0E0E0, #8F4E63)",
                        }}
                      />
                      <Typography sx={{ fontSize: "14px", color: "#7C7C7C" }}>+</Typography>
                    </Box>
                  </Paper>
                )}
*/}
              </Box>
            </Grid>
          )}
        </Grid>
      </Box>
      <MainModal
        isOpen={openDeleteModal}
        Title="Eliminar campañas"
        message="Esta seguro de quedesea eliminar las campañas seleccionadas? Esta acción no podrá revertirse."
        primaryButtonText="Eliminar"
        secondaryButtonText="Cancelar"
        onPrimaryClick={() =>
          campaignToDelete
            ? handleDeleteCampaign(campaignToDelete.id)
            : handleDeleteCampaign(selectedCampaigns.map(index => filteredCampaigns[index]?.id))
        }
        onSecondaryClick={() => setOpenDeleteModal(false)}
      />

      <Dialog
        open={openInfoModal}
        onClose={() => setOpenInfoModal(false)}
        PaperProps={{
          sx: {
            width: "585px",
            height: "435px",
            padding: "24px",
            borderRadius: "12px",
            boxSizing: "border-box",
          }
        }}
      >
        <DialogTitle
          sx={{
            fontFamily: "Poppins",
            fontWeight: 600,
            fontSize: "20px",
            color: "#574B4F",
            paddingBottom: 0,
            textTransform: "none",
            pl: "5px",
            marginTop: "-20px",
          }}
        >
          Información visible en la sección campañas
        </DialogTitle>
        {/* Línea divisoria */}
        <Divider
          sx={{
            position: "absolute",
            marginY: "47px",
            left: "0px",
            backgroundColor: "#9F94A5",
            height: "1px",
            width: "100%",
            opacity: 0.3
          }}
        />

        <DialogContent sx={{ paddingTop: "10px" }}>
          <List sx={{ pl: "-20px" }}>
            <ListItem disablePadding sx={{ opacity: 0.5, marginBottom: "4px", marginTop: "15px" }}>
              <Checkbox
                checked
                checkedIcon={
                  <Box
                    sx={{
                      width: '24px',
                      height: '24px',
                    }}
                  >
                    <img
                      src={IconCheckBox1}
                      alt="Seleccionado"
                      style={{ width: '24px', height: '24px' }}
                    />
                  </Box>
                }
                sx={{
                  color: '#574861',
                  '&.Mui-checked': {
                    color: '#7B354D'
                  },
                  '&.MuiCheckbox-indeterminate': {
                    color: '#7B354D'
                  }
                }} disabled />
              <ListItemText
                primary="Progreso de la campaña seleccionada"
                primaryTypographyProps={{
                  sx: { fontFamily: "Poppins", color: "#9B9295", fontSize: "16px" }
                }}
              />
            </ListItem>
            {[
              "Horarios",
              "Prueba de envío de mensaje",
              "Resultados de envío por día"
            ].map((text, i) => (
              <ListItem key={i} disablePadding sx={{ marginBottom: "4px" }}>
                <Checkbox
                  checked={infoChecks[text]}
                  onChange={() =>
                    setInfoChecks((prev) => ({ ...prev, [text]: !prev[text] }))
                  }
                  checkedIcon={
                    <Box
                      sx={{
                        width: '24px',
                        height: '24px',
                      }}
                    >
                      <img
                        src={IconCheckBox1}
                        alt="Seleccionado"
                        style={{ width: '24px', height: '24px' }}
                      />
                    </Box>
                  }
                  sx={{
                    color: '#574861',
                    '&.Mui-checked': {
                      color: '#7B354D'
                    },
                    '&.MuiCheckbox-indeterminate': {
                      color: '#7B354D'
                    }
                  }}
                />
                <ListItemText
                  primary={text}
                  primaryTypographyProps={{
                    sx: {
                      fontFamily: "Poppins",
                      color: "#8F4D63",
                      fontWeight: 500,
                      fontSize: "16px",
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </DialogContent>

        {/* Línea divisoria */}
        <Divider
          sx={{
            position: "absolute",
            marginY: "332px",
            left: "0px",
            backgroundColor: "#9F94A5",
            height: "1px",
            width: "100%",
            opacity: 0.3
          }}
        />


        <DialogActions sx={{
          justifyContent: "space-between", paddingX: "24px", paddingBottom: "8px",
          marginLeft: "-20px",
          marginRight: "-20px",
          marginBottom: "-15px",
        }}>


          <Button
            variant="outlined"
            onClick={() => setOpenInfoModal(false)}
            sx={{
              border: "1px solid #CCCFD2",
              borderRadius: "4px",
              color: "#833A53",
              backgroundColor: "transparent",
              fontVariant: "normal",
              letterSpacing: "1.12px",
              fontWeight: "500",
              fontSize: "14px",
              fontFamily: "Poppins",
              opacity: 1,
              "&:hover": {
                backgroundColor: "#f3e6eb",
                fontSize: "14px",
                fontFamily: "Poppins",
                color: "#833A53",
                letterSpacing: "1.12px",
                opacity: 1,
              },
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveInfoModal}
            sx={{
              background: "#833A53 0% 0% no-repeat padding-box",
              border: "1px solid #D4D1D1",
              borderRadius: "4px",
              opacity: 1,
              fontVariant: "normal",
              fontWeight: "500",
              fontSize: "14px",
              fontFamily: "Poppins",
              letterSpacing: "1.12px",
              color: "#FFFFFF", // Letra blanca
            }}
          >
            Guardar cambios
          </Button>
        </DialogActions>
      </Dialog>

      {/*Modal Creación*/}

      <Dialog
        open={openCreateCampaignModal}
        onClose={(_, reason) => {
          if (reason === "backdropClick") return;
          handleCloseModalCampaña();
        }}

        maxWidth={false}
        fullWidth
        PaperProps={{
          sx: {
            width: "810px",
            height: "668px",
            borderRadius: "12px",
            padding: "32px",
            boxSizing: "border-box",
            //BORRAR LEFT 28%
            //left: '28%'
          }
        }}
      >
        <Box sx={{ height: "110px", }}>

          <DialogTitle
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "20px",
              color: "#574B4F",
              paddingBottom: "0px",
              pl: "9px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              textTransform: "none",
              marginTop: "-25px",
              marginLeft: "-20px"
            }}
          >
            Crear campaña SMS
            <IconButton onClick={handleCloseModalCampaña}
              sx={{
                fontSize: "22px", color: "#574B4F",
                marginLeft: "744px",
                marginTop: "-28px",
                position: "absolute"
              }}
            >
              <img
                src={IconCloseModal}
                alt="x"
                width="24"
                height="24"
              />
            </IconButton>
          </DialogTitle>

          {/* Línea divisoria */}
          <Divider sx={{ width: 'calc(100% + 64px)', marginLeft: '-32px', mt: 1.5, mb: 1.5 }} />

          {/*Stepper */}
          <Box sx={{ padding: "0 0px" }}>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", width: "100%" }}>
              {["Nombre y horarios", "Registros", "Mensaje", "Configuraciones"].map((label, index) => {
                const isActive = index === activeStep + 1;
                const isCompleted = index < activeStep + 1;
                const isLast = index === 3;
                console.log(index, activeStep);

                return (
                  <React.Fragment key={label}>
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: "90px", }}>
                      <Box
                        sx={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          border: `2px solid ${isActive || isCompleted ? "#8F4D63" : "#574B4F66"}`,
                          backgroundColor: isActive ? "#8F4D63" : isCompleted ? "#8F4D63" : "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center", marginTop: "0px"
                        }}
                      >
                        {isActive ? (
                          <img
                            src={IconCheckedCircle3}
                            alt="Paso activo"
                            style={{
                              width: '28px',
                              height: '28px'
                            }}
                          />
                        ) : isCompleted ? (
                          <img
                            src={IconCheckedCircle2}
                            alt="Paso completado"
                            style={{
                              width: '28px',
                              height: '28px',
                            }}
                          />
                        ) : null}
                      </Box>

                      <Typography
                        sx={{
                          position: "absolute",
                          marginTop: "30px",
                          fontSize: "12px",
                          fontFamily: "Poppins",
                          color: isActive ? "#8F4D63" : "#9B9295",
                          textAlign: "center",
                          fontWeight: 500,
                          whiteSpace: "normal",
                          overflowWrap: "break-word",
                          maxWidth: "110px",
                        }}
                      >
                        {label}
                      </Typography>
                    </Box>

                    {!isLast && (
                      <Box
                        sx={{
                          width: "70px",
                          height: "2px",
                          mx: "20px",
                        }}
                      />
                    )}

                  </React.Fragment>
                );
              })}
            </Box>
            <Box>
              <Divider
                sx={{
                  width: '174px', position: "absolute", border: '1.5px solid',
                  mt: "-39px", ml: "86px", borderColor: activeStep === -1 ? "#574B4F66" : "#8F4E63"
                }}
              />
              <Divider
                sx={{
                  width: '174px', position: "absolute", border: '1.5px solid',
                  mt: "-39px", ml: "286px", borderColor: activeStep > 0 ? "#8F4E63" : "#574B4F66"
                }}
              />
              <Divider
                sx={{
                  width: '174px', position: "absolute", border: '1.5px solid',
                  mt: "-39px", ml: "486px", borderColor: activeStep === 2 ? "#8F4E63" : "#574B4F66"
                }}
              />
            </Box>
          </Box>

        </Box>

        {/* Línea divisoria */}
        <Divider
          sx={{
            position: "absolute",
            marginY: "116px",
            left: "0px",
            backgroundColor: "#9F94A5",
            height: "1px",
            width: "100%",
            opacity: 0.3
          }}
        />
        <Box
          sx={{
            overflowY: 'auto', display: "flex", flexDirection: "column", marginTop: "0px", paddingBottom: 10,
          }}
        >
          {activeStep === -1 && (
            <Box sx={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: 4, maxHeight: "399px", overflowY: "auto" }}>

              {/* Box 1: Ingrese un nombre */}

              <Box
                sx={{
                  width: "340px",
                  height: "88px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    color: "#574B4F",
                  }}
                >
                  Ingrese un nombre
                  <span style={{ color: "#D01247" }}>*</span>
                </Typography>
                <TextField
                  variant="outlined"
                  placeholder="Nombre"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  error={isNameInvalid}
                  helperText={
                    campaignName
                      ? campaignName.length > 40
                        ? "Máximo 40 caracteres"
                        : !/^[a-zA-Z0-9ñÑ ]+$/.test(campaignName)
                          ? "Formato inválido"
                          : ""
                      : ""
                  }
                  FormHelperTextProps={{
                    sx: {
                      fontFamily: 'Poppins, sans-serif',
                    },
                  }}
                  InputProps={{
                    endAdornment:
                      <Tooltip
                        title={
                          <Box
                            sx={{
                              backgroundColor: "#FFFFFF",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                              padding: "8px 12px",
                              fontSize: "14px",
                              fontFamily: "Poppins",
                              color: "#574B4F",
                              whiteSpace: "pre-line",
                              transform: "translate(-1px, -15px)",
                              borderColor: "#00131F3D",
                              borderStyle: "solid",
                              borderWidth: "1px"
                            }}
                          >
                            <>
                              • Solo caracteres alfabéticos<br />
                              • Longitud máxima de 40<br />
                              caracteres
                            </>
                          </Box>
                        }
                        placement="bottom-end"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "transparent",
                              padding: 0
                            }
                          }
                        }}
                      >
                        <InputAdornment position="end">
                          <img
                            src={isNameInvalid ? infoiconerror : infoicon}
                            alt="info-icon"
                            style={{ width: 24, height: 24 }}
                          />
                        </InputAdornment>
                      </Tooltip>

                  }}
                  sx={{
                    width: "340px",
                    height: "54px",
                    fontFamily: "Poppins",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins",
                      height: "54px",
                      boxSizing: "border-box",
                    }
                  }}
                />
              </Box>

              {/* Box 2: Horarios */}
              {/* Renderiza todos los horarios */}
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "#574B4F", marginBottom: "-10px", marginTop: "-15px"
                }}
              >
                Ingresar de 1 a 5 horarios
                <span style={{ color: "#D01247" }}>*</span>
              </Typography>
              {horarios.map((horario, index) => (
                <React.Fragment key={index}>
                  {/*Modo de operación
                  {index !== 0 && mostrarModoOperacion && (
                    <Box sx={{ mt: -2, mb: -2, ml: 2 }}>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontWeight: 500,
                          fontSize: "18px",
                          color: "#330F1B",
                          marginBottom: "8px",
                        }}
                      >
                        Modo de operación
                      </Typography>

                      <FormControl>
                        <RadioGroup row>
                          <FormControlLabel
                            control={
                              <Radio
                                value="reanudar"
                                sx={{
                                  color: "#574B4F",
                                  '&.Mui-checked': { color: "#8F4D63" }
                                }}
                              />
                            }
                            label={
                              <Typography sx={{ fontFamily: "Poppins", fontSize: "16px", color: "#574B4F" }}>
                                Reanudar
                              </Typography>
                            }
                          />

                          <FormControlLabel
                            control={
                              <Radio
                                value="reciclar"
                                sx={{
                                  color: "#574B4F",
                                  '&.Mui-checked': { color: "#8F4D63" }
                                }}
                              />
                            }
                            label={
                              <Typography sx={{ fontFamily: "Poppins", fontSize: "16px", color: "#574B4F" }}>
                                Reciclar
                              </Typography>
                            }
                          />


                        </RadioGroup>
                      </FormControl>
                    </Box>
                  )}*/}

                  <Box
                    key={index}
                    sx={{
                      width: "672px",
                      backgroundColor: "#F2EBEDCC",
                      borderRadius: "8px",
                      padding: "16px",
                      marginTop: "-5px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px"
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontSize: "16px",
                          fontWeight: 500,
                          color: "#574B4F",
                        }}
                      >
                        {`Horario ${index + 1}`}
                      </Typography>
                    </Box>
                    {/*Horarios textfields */}
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <TextField
                        key={`start-${index}`}
                        variant="outlined"
                        placeholder="Inicia"
                        value={
                          horario.start
                            ? horario.start.toLocaleString('es-MX', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                            : ''
                        }
                        sx={{
                          width: "262px", height: "56px", backgroundColor: "#FFFFFF", '& .MuiInputBase-input': {
                            fontFamily: 'Poppins', fontSize: '16px', color: "#574B4F"
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => {
                                  setCalendarAnchor(e.currentTarget);
                                  setCalendarOpen(true);
                                  setCalendarTarget("start");
                                  setCurrentHorarioIndex(index);
                                  setCalendarInitialDate(horario.start ?? null);
                                }}
                                size="small"
                                sx={{ padding: 0 }}
                              >
                                <CalendarTodayIcon sx={{ width: "15px", height: "15px", color: "#8F4D63" }} />
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                      />
                      <TextField
                        key={`end-${index}`}
                        variant="outlined"
                        placeholder="Termina"
                        value={
                          horario.end
                            ? horario.end.toLocaleString('es-MX', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                            : ''
                        }
                        sx={{
                          width: "262px", height: "56px", backgroundColor: "#FFFFFF", '& .MuiInputBase-input': {
                            fontFamily: 'Poppins', fontSize: '16px', color: "#574B4F"
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => {
                                  setCalendarAnchor(e.currentTarget);
                                  setCalendarOpen(true);
                                  setCalendarTarget("end");
                                  setCurrentHorarioIndex(index);
                                  setCalendarInitialDate(horario.end ?? null);
                                }}
                                size="small"
                                sx={{ padding: 0 }}
                              >
                                <CalendarTodayIcon sx={{ width: "15px", height: "15px", color: "#8F4D63" }} />
                              </IconButton>

                            </InputAdornment>
                          )
                        }}
                      />
                      {/* Botones a la derecha */}
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0 }}>
                        {/* Eliminar */}
                        {horarios.length > 1 && (
                          <Tooltip title="Eliminar" arrow placement="top"
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "rgba(0, 0, 0, 0.8)",
                                  color: "#DEDADA",
                                  fontFamily: "Poppins, sans-serif",
                                  fontSize: "12px",
                                  padding: "6px 8px",
                                  borderRadius: "8px",
                                  boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                                }
                              },
                              arrow: {
                                sx: {
                                  color: "rgba(0, 0, 0, 0.8)"
                                }
                              }
                            }}
                            PopperProps={{
                              modifiers: [
                                {
                                  name: 'offset',
                                  options: {
                                    offset: [-0, -10] // [h,v]
                                  }
                                }
                              ]
                            }}
                          >
                            <IconButton onClick={() => handleEliminarHorario(index)}>
                              <Box
                                component="img"
                                src={IconTrash}
                                alt="Eliminar"
                                sx={{ width: 24, height: 24, cursor: "pointer", opacity: 0.6, }}
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                        {/* Agregar solo en el último horario */}
                        {index === horarios.length - 1 && horarios.length < 5 && (
                          <Tooltip title="Añadir horario" arrow placement="top"
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "rgba(0, 0, 0, 0.8)",
                                  color: "#DEDADA",
                                  fontFamily: "Poppins, sans-serif",
                                  fontSize: "12px",
                                  padding: "6px 8px",
                                  borderRadius: "8px",
                                }
                              },
                              arrow: {
                                sx: {
                                  color: "rgba(0, 0, 0, 0.8)"
                                }
                              }
                            }}
                            PopperProps={{
                              modifiers: [
                                {
                                  name: 'offset',
                                  options: {
                                    offset: [0, -12]
                                  }
                                }
                              ]
                            }}
                          >
                            <IconButton onClick={handleAgregarHorario} disabled={horarios.length >= 5}>
                              <Box
                                component="img"
                                src={IconCirclePlus}
                                alt="Agregar Horario"
                                sx={{ width: "24px", height: "24px", cursor: "pointer", }}
                              />
                            </IconButton>
                          </Tooltip>
                        )}
                      </Box>

                    </Box>
                    {index === 0 && (
                      <Box
                        sx={{
                          width: "250px",
                          height: "30px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "center", marginTop: "2px"
                        }}
                      >
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px"
                          }}
                        >
                          <Checkbox
                            checked={autoStart}
                            disabled={!canStartStopCampaigns}
                            onChange={(e) => {
                              setAutoStart(e.target.checked);
                              setIsChecked(e.target.checked);
                            }}
                            icon={
                              <Box
                                sx={{
                                  width: "20px",
                                  height: "20px",
                                  borderRadius: "4px",
                                  border: "2px solid #574B4FCC"
                                }}
                              />
                            }
                            checkedIcon={
                              <Box
                                sx={{
                                  width: '24px',
                                  height: '24px',
                                  position: 'relative',
                                  marginTop: '0px',
                                  marginLeft: '-2px',
                                }}
                              >
                                <img
                                  src={IconCheckBox1}
                                  alt="Seleccionado"
                                  style={{ width: '24px', height: '24px' }}
                                />
                              </Box>
                            }
                            sx={{
                              color: "#8F4D63",
                              "&.Mui-checked": { color: "#8F4D63" },
                              alignSelf: "flex-start",
                              padding: 0,
                            }}
                          />
                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "14px",
                              color: isChecked ? '#8F4D63' : '#574B4FCC',
                              whiteSpace: "nowrap",
                            }}
                          >
                            Iniciar campaña automáticamente
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  </Box>

                  {/* Checkbox Iniciar campaña automáticamente 
                  {index === 0 && (
                    <Box
                      sx={{
                        width: "250px",
                        height: "80px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        mt: horarios.length <= 1 ? -4.5 : -1,
                        marginBotttom: -1,
                        ml: 2
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px"
                        }}
                      >
                        <Checkbox
                          checked={autoStart}
                          disabled={!canStartStopCampaigns}
                          onChange={(e) => setAutoStart(e.target.checked)}
                          icon={
                            <Box
                              sx={{
                                width: "20px",
                                height: "20px",
                                borderRadius: "4px",
                                border: "2px solid #574B4FCC",
                              }}
                            />
                          }
                          checkedIcon={
                            <Box
                              sx={{
                                width: '24px',
                                height: '24px',
                                position: 'relative',
                                marginTop: '0px',
                                marginLeft: '-2px',
                              }}
                            >
                              <img
                                src={IconCheckBox1}
                                alt="Seleccionado"
                                style={{ width: '24px', height: '24px' }}
                              />
                            </Box>
                          }
                          sx={{
                            color: "#8F4D63",
                            "&.Mui-checked": { color: "#8F4D63" },
                            alignSelf: "flex-start",
                            padding: 0,
                          }}
                        />
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontSize: "14px",
                            color: isChecked ? '#8F4D63' : '#574B4FCC',
                            whiteSpace: "nowrap",
                          }}
                        >
                          Iniciar campaña automáticamente
                        </Typography>
                      </Box>
                    </Box>
                  )}*/}
                </React.Fragment>
              ))}

            </Box>
          )}

          {activeStep === 0 && (
            <Box sx={{ marginTop: "30px", display: "flex", flexDirection: "column", gap: 2, maxHeight: "420px", overflowY: "auto" }}>
              {!fileSuccess && (
                <Typography sx={{ fontFamily: 'Poppins', fontSize: '18px', color: '#330F1B', mt: "-7px", textAlign: 'center' }}>
                  Cargue un archivo desde su biblioteca.
                </Typography>

              )}

              {!postCargaActiva && uploadedFile && (
                <Box sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: "-10px", mt: 1,
                  marginLeft: mostrarValidacionCP ? "-50px" : "0px",
                  gap: mostrarValidacionCP ? 21 : 27
                }}
                >
                  <Typography sx={{ fontFamily: 'Poppins', fontSize: '18px', color: '#330F1B', textAlign: 'left' }}>
                    Archivo cargado
                  </Typography>
                  <Typography sx={{ fontFamily: 'Poppins', fontSize: '18px', color: '#330F1B', textAlign: 'right' }}>
                    {mostrarValidacionCP
                      ? "Validación de código postal"
                      : "Seleccionar datos"}
                  </Typography>
                </Box>
              )}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 4,
                  width: '100%',
                  marginTop: '16px',
                  overflowY: mostrarValidacionCP ? "hidden" : "visible",
                }}
              >

                {/* DropZon´t (Cargue un archivo desde su biblioteca*/}
                {!fileSuccess && (
                  <Box sx={{ width: "320px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <Box
                      marginBottom={'20px'} marginTop={'10px'}
                      onClick={(e) => {
                        e.stopPropagation();

                        if (bloquearCambioArchivo) return;

                        fileInputRef.current?.click();
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();

                        if (bloquearCambioArchivo) {
                          e.dataTransfer.dropEffect = "none";
                          return;
                        }

                        e.dataTransfer.dropEffect = "copy";
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();

                        if (bloquearCambioArchivo) return;

                        const file = e.dataTransfer.files?.[0];

                        if (file) {
                          setUploadedFile(file);
                          handleManageFile(file);
                        }
                      }}
                      sx={{
                        display: 'flex',
                        justifyContent: fileSuccess ? 'flex-start' : 'center',
                        alignItems: 'center',
                        width: '100%',
                      }}
                    >
                      <Box
                        sx={{
                          width: '200px',
                          height: '200px',
                          minWidth: '200px',
                          minHeight: '200px',
                          maxWidth: '200px',
                          maxHeight: '200px',
                          border: fileError
                            ? '2px solid #EF5466'
                            : fileSuccess
                              ? '2px solid #8F4E63CC'
                              : '2px dashed #D9B4C3',
                          backgroundColor: fileError
                            ? '#FFF4F5'
                            : fileSuccess
                              ? '#E5CBD333'
                              : 'transparent',
                          borderRadius: '8px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          textAlign: 'center',
                          fontFamily: 'Poppins',
                          fontSize: '13px',
                          color: '#330F1B',
                          cursor: 'pointer',
                          px: 1,
                          marginLeft: fileSuccess ? '80px' : '380px',
                        }}
                      >
                        {/*Tooltip */}
                        <Box
                          sx={{
                            position: 'absolute',
                            marginTop: "-148px",
                            marginRight: '-140px',
                            width: 24,
                            height: 24,

                          }}
                        >
                          <Tooltip
                            placement="right"
                            title={
                              fileError ? (
                                <Box sx={{ fontFamily: 'Poppins', fontSize: '14px', color: '#EF5466', opacity: 0.7 }}>
                                  Solo se permiten archivos .xlsx
                                </Box>
                              ) : (
                                <Box sx={{ fontFamily: 'Poppins', fontSize: '14px', color: '#000000', opacity: 0.7 }}>
                                  · El archivo debe ser Excel (.xls/.xlsx)<br />
                                  · La primera columna debe contener<br />
                                  el ID de cada registro<br />
                                  · Los teléfonos y datos adicionales<br />
                                  pueden presentarse en cualquier<br />
                                  orden<br />
                                  · Las columnas deben contar con el<br />
                                  formato de texto o dato general
                                </Box>
                              )
                            }
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "#FFFFFF",
                                  borderRadius: "8px",
                                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                                  padding: "8px 12px",
                                  fontSize: "14px",
                                  fontFamily: "Poppins",
                                  color: "#000000",
                                  whiteSpace: "pre-line",
                                  transform: "translate(-5px, -5px)",
                                  borderColor: "#00131F3D",
                                  borderStyle: "solid",
                                  borderWidth: "1px"
                                }
                              }
                            }}
                            PopperProps={{
                              modifiers: [
                                {
                                  name: 'offset',
                                  options: {
                                    offset: [104, -260]
                                  }
                                }
                              ]
                            }}
                          >
                            <img
                              src={fileError ? infoiconerror : infoicon}
                              alt="estado"
                              style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                            />
                          </Tooltip>
                          {fileSuccess && (
                            <Tooltip title="Eliminar" arrow placement="top"
                              componentsProps={{
                                tooltip: {
                                  sx: {
                                    backgroundColor: "rgba(0, 0, 0, 0.8)",
                                    color: "#CCC3C3",
                                    fontFamily: "Poppins, sans-serif",
                                    fontSize: "12px",
                                    padding: "6px 8px",
                                    borderRadius: "8px",
                                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                                  }
                                },
                                arrow: {
                                  sx: {
                                    color: "rgba(0, 0, 0, 0.8)"
                                  }
                                }
                              }}
                              PopperProps={{
                                modifiers: [
                                  {
                                    name: 'offset',
                                    options: {
                                      offset: [0, -8]
                                    }
                                  }
                                ]
                              }}
                            >
                              <IconButton
                                onClick={handleRemoveUploadedFile}
                                sx={{
                                  position: 'absolute',
                                  mt: 8,
                                  marginLeft: "30px",
                                  width: 24,
                                  height: 24,
                                  padding: 0,
                                }}
                              >
                                <img src={Thrashicon} alt="Eliminar archivo" style={{ width: 24, height: 24 }} />
                              </IconButton>
                            </Tooltip>
                          )}

                        </Box>

                        <input
                          type="file"
                          hidden
                          ref={fileInputRef}
                          disabled={bloquearCambioArchivo}
                          onClick={(e) => {
                            if (bloquearCambioArchivo) {
                              e.preventDefault();
                            }
                          }}
                          onChange={(e) => {
                            if (bloquearCambioArchivo) {
                              e.target.value = "";
                              return;
                            }

                            const file = e.target.files?.[0];

                            if (file) {
                              setUploadedFile(file);
                              handleManageFile(file);
                            }
                          }}
                        />

                        <Box sx={{ width: '142px', height: '100px' }}>
                          <img
                            src={
                              fileError
                                ? IconCloudError
                                : fileSuccess
                                  ? CloudCheckedIcon
                                  : UpCloudIcon
                            }
                            alt="estado archivo"
                            style={{ marginBottom: '8px', width: "72px", height: "48px" }}
                          />

                          <Typography
                            sx={{
                              fontWeight: 600,
                              fontFamily: 'Poppins',
                              color: '#330F1B',
                              fontSize: '14px',
                              opacity: !fileError && !fileSuccess ? 0.6 : 1,
                            }}
                          >
                            {fileError
                              ? 'Archivo inválido'
                              : fileSuccess
                                ? 'Archivo cargado'
                                : 'Subir archivo'}
                          </Typography>

                          <Typography
                            sx={{
                              fontFamily: 'Poppins',
                              fontSize: '12px',
                              color: '#574B4F',
                              opacity: 0.7,
                              textAlign: 'center',
                              wordBreak: 'break-word',
                              maxWidth: '142px',
                            }}
                          >
                            {fileSuccess && uploadedFile
                              ? uploadedFile.name.length > 30
                                ? `${uploadedFile.name.slice(0, 30)}...`
                                : uploadedFile.name
                              : 'Arrastre un archivo aquí, o selecciónelo.'}
                          </Typography>
                          {fileSuccess && (
                            <Typography
                              sx={{
                                fontFamily: 'Poppins',
                                fontSize: '12px',
                                color: '#574B4F',
                                opacity: 0.7,
                                textAlign: 'center',
                                mt: '4px'
                              }}
                            >
                              Total de registros: {excelData.length}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </Box>


                    {!fileSuccess && (
                      <Box
                        sx={{
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                          mt: -1, ml: '380px'
                        }}
                      >
                        <Button
                          disableRipple
                          sx={{
                            backgroundColor: 'transparent',
                            textTransform: 'none',
                            padding: 0,
                            minWidth: 'auto',
                            '&:hover': {
                              backgroundColor: 'transparent'
                            }
                          }}
                        >
                          <a
                            href="/Quantum/Files/ArchivoEjemplo.xlsx"
                            download
                            style={{ textDecoration: 'none' }}
                          >
                            <Typography
                              sx={{
                                textDecoration: 'underline',
                                fontFamily: 'Poppins',
                                fontSize: '11px',
                                color: '#8F4D63',
                                cursor: 'pointer',
                              }}
                            >
                              Descargar archivo de muestra
                            </Typography>
                          </a>

                        </Button>
                      </Box>
                    )}


                    {uploadedFile && !postCargaActiva && (
                      <FormControl fullWidth sx={{ marginTop: "24px" }}>
                        <Select
                          value={selectedSheet}
                          onChange={handleSheetChange}
                          displayEmpty
                          renderValue={(selected) =>
                            selected ? (
                              <span style={{ color: '#786E71', fontFamily: 'Poppins, sans-serif', fontSize: '12px' }}>
                                {selected}
                              </span>
                            ) : (
                              <span style={{ color: '#786E71', fontFamily: 'Poppins, sans-serif', fontSize: '12px' }}>
                                Seleccionar hoja
                              </span>
                            )
                          }
                          sx={{
                            marginLeft: '80px',
                            marginTop: '-5px',
                            color: '#786E71',
                            width: '200px',
                            height: '40px',
                            borderRadius: '8px',
                            backgroundColor: '#FFFFFF',
                            fontFamily: 'Poppins',
                            fontSize: '12px',
                            mb: 0
                          }}
                        >
                          {sheetNames.map((name, idx) => (
                            <MenuItem
                              key={idx}
                              value={name}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontSize: '12px',
                                color: '#9B9295',
                                '&:hover': {
                                  backgroundColor: '#F2EBED', // color solo al pasar el mouse
                                },
                                '&.Mui-selected': {
                                  backgroundColor: 'transparent', //  quita el fondo cuando está seleccionado
                                },
                                '&.Mui-selected:hover': {
                                  backgroundColor: '#F2EBED', //  mantiene el hover cuando está seleccionado
                                },
                              }}
                            >
                              {name}
                            </MenuItem>
                          ))}
                        </Select>

                      </FormControl>


                    )}
                  </Box>
                )}
                {/* DropZon´t para pagina siguiente (Archivo cargado / Seleccionar datos)*/}
                {!postCargaActiva && uploadedFile && (
                  <Box sx={{ width: "320px", display: "flex", flexDirection: "column", alignItems: "center", marginLeft: mostrarValidacionCP ? "-40px" : "0px", }}>
                    <Box
                      marginBottom={'20px'}
                      marginTop={'10px'}
                      onClick={(e) => {
                        e.stopPropagation();
                        return;
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();

                        e.dataTransfer.dropEffect = "none";
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();

                        return;
                      }}
                      sx={{
                        display: 'flex',
                        justifyContent: fileSuccess ? 'flex-start' : 'center',
                        alignItems: 'center',
                        width: '100%'
                      }}
                    >
                      <Box
                        sx={{
                          width: '200px',
                          height: '200px',
                          minWidth: '200px',
                          minHeight: '200px',
                          maxWidth: '200px',
                          maxHeight: '200px',
                          border: fileError
                            ? '2px solid #EF5466'
                            : fileSuccess
                              ? '2px solid #8F4E63CC'
                              : '2px dashed #D9B4C3',
                          backgroundColor: fileError
                            ? '#FFF4F5'
                            : fileSuccess
                              ? '#E5CBD333'
                              : 'transparent',
                          borderRadius: '8px',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                          alignItems: 'center',
                          textAlign: 'center',
                          fontFamily: 'Poppins',
                          fontSize: '13px',
                          color: '#330F1B',
                          cursor: 'default',
                          px: 1,
                          marginLeft: fileSuccess ? '76px' : '380px',
                        }}
                      >
                        {/*Tooltip */}
                        <Box
                          sx={{
                            position: 'absolute',
                            marginTop: "-148px",
                            marginRight: '-140px',
                            width: 24,
                            height: 24,

                          }}
                        >
                          <Tooltip
                            placement="right"
                            title={
                              fileError ? (
                                <Box sx={{ fontFamily: 'Poppins', fontSize: '14px', color: '#EF5466', opacity: 0.7 }}>
                                  Solo se permiten archivos .xlsx
                                </Box>
                              ) : (
                                <Box sx={{ fontFamily: 'Poppins', fontSize: '14px', color: '#000000', opacity: 0.7 }}>
                                  · El archivo debe ser Excel (.xls/.xlsx)<br />
                                  · La primera columna debe contener<br />
                                  el ID de cada registro<br />
                                  · Los teléfonos y datos adicionales<br />
                                  pueden presentarse en cualquier<br />
                                  orden<br />
                                  · Las columnas deben contar con el<br />
                                  formato de texto o dato general
                                </Box>
                              )
                            }
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "#FFFFFF",
                                  borderRadius: "8px",
                                  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                                  padding: "8px 12px",
                                  fontSize: "14px",
                                  fontFamily: "Poppins",
                                  color: "#000000",
                                  whiteSpace: "pre-line",
                                  transform: "translate(-5px, -5px)",
                                  borderColor: "#00131F3D",
                                  borderStyle: "solid",
                                  borderWidth: "1px"
                                }
                              }
                            }}
                            PopperProps={{
                              modifiers: [
                                {
                                  name: 'offset',
                                  options: {
                                    offset: [104, -30]
                                  }
                                }
                              ]
                            }}
                          >
                            <img
                              src={fileError ? infoiconerror : infoicon}
                              alt="estado"
                              style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                            />
                          </Tooltip>
                          {!postCargaActiva && uploadedFile && !mostrarValidacionCP && (
                            <Tooltip title="Eliminar" arrow placement="top"
                              componentsProps={{
                                tooltip: {
                                  sx: {
                                    backgroundColor: "rgba(0, 0, 0, 0.9)",
                                    color: "#CCC3C3",
                                    fontFamily: "Poppins, sans-serif",
                                    fontSize: "12px",
                                    padding: "6px 8px",
                                    borderRadius: "8px",
                                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                                  }
                                },
                                arrow: {
                                  sx: {
                                    color: "rgba(0, 0, 0, 0.8)"
                                  }
                                }
                              }}
                              PopperProps={{
                                modifiers: [
                                  {
                                    name: 'offset',
                                    options: {
                                      offset: [0, -8]
                                    }
                                  }
                                ]
                              }}
                            >
                              <IconButton
                                onClick={
                                  handleRemoveUploadedFile
                                }
                                sx={{
                                  position: 'absolute',
                                  mt: 8,
                                  marginLeft: "30px",
                                  width: 24,
                                  height: 24,
                                  padding: 0,
                                }}
                              >
                                <img src={Thrashicon} alt="Eliminar archivo" style={{ width: 24, height: 24 }} />
                              </IconButton>
                            </Tooltip>
                          )}

                        </Box>

                        <input
                          type="file"
                          hidden
                          ref={fileInputRef}
                          disabled={true}
                          onChange={(e) => {
                            e.target.value = "";
                            return;
                          }}
                        />

                        <Box sx={{ width: '142px', height: '120px' }}>
                          <img
                            src={
                              fileError
                                ? IconCloudError
                                : fileSuccess
                                  ? CloudCheckedIcon
                                  : UpCloudIcon
                            }
                            alt="estado archivo"
                            style={{ marginBottom: '8px', width: "72px", height: "48px" }}
                          />

                          <Typography
                            sx={{
                              fontWeight: 600,
                              fontFamily: 'Poppins',
                              color: '#330F1B',
                              fontSize: '14px',
                              opacity: !fileError && !fileSuccess ? 0.6 : 1,
                            }}
                          >
                            {fileError
                              ? 'Archivo inválido'
                              : fileSuccess
                                ? 'Archivo cargado'
                                : 'Subir archivo'}
                          </Typography>

                          <Typography
                            sx={{
                              fontFamily: 'Poppins',
                              fontSize: '12px',
                              color: '#574B4F',
                              opacity: 0.7,
                              textAlign: 'center',
                              wordBreak: 'break-word',
                              maxWidth: '142px',
                            }}
                          >
                            {fileSuccess && uploadedFile
                              ? uploadedFile.name.length > 30
                                ? `${uploadedFile.name.slice(0, 30)}...`
                                : uploadedFile.name
                              : 'Arrastre un archivo aquí, o selecciónelo.'}
                          </Typography>
                          {fileSuccess && (
                            <Typography
                              sx={{
                                fontFamily: 'Poppins',
                                fontSize: '12px',
                                color: '#574B4F',
                                opacity: 0.7,
                                textAlign: 'center',
                                mt: '4px'
                              }}
                            >
                              Total de registros: {excelData.length}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    </Box>


                    {/*Descargar archivo de muestra*/}
                    {!fileSuccess && (
                      <Box
                        sx={{
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                          mt: -1, ml: '380px'
                        }}
                      >
                        <Button
                          disableRipple
                          sx={{
                            backgroundColor: 'transparent',
                            textTransform: 'none',
                            padding: 0,
                            minWidth: 'auto',
                            '&:hover': {
                              backgroundColor: 'transparent'
                            }
                          }}
                        >
                          <Typography
                            sx={{
                              textDecoration: "underline",
                              fontFamily: 'Poppins',
                              fontSize: '11px',
                              color: "#8F4D63",
                            }}
                          >
                            Descargar archivo de muestra
                          </Typography>
                        </Button>
                      </Box>
                    )}


                    {uploadedFile && !postCargaActiva && (
                      <FormControl fullWidth sx={{ marginTop: "24px" }}>
                        <Select
                          value={selectedSheet}
                          onChange={handleSheetChange}
                          disabled={mostrarValidacionCP}
                          displayEmpty
                          renderValue={(selected) =>
                            selected ? (
                              <span style={{ color: '#786E71', fontFamily: 'Poppins, sans-serif', fontSize: '12px' }}>
                                {selected}
                              </span>
                            ) : (
                              <span style={{ color: '#786E71', fontFamily: 'Poppins, sans-serif', fontSize: '12px' }}>
                                Seleccionar hoja
                              </span>
                            )
                          }
                          sx={{
                            marginLeft: '80px',
                            marginTop: '-5px',
                            color: '#786E71',
                            width: '200px',
                            height: '40px',
                            borderRadius: '8px',
                            backgroundColor: mostrarValidacionCP ? "#E3E2E2" : "#FFFFFF",
                            fontFamily: 'Poppins',
                            fontSize: '12px',
                            mb: 0
                          }}
                        >
                          {sheetNames.map((name, idx) => (
                            <MenuItem
                              key={idx}
                              value={name}
                              sx={{
                                fontFamily: 'Poppins, sans-serif',
                                fontSize: '12px',
                                color: '#9B9295',
                                '&:hover': {
                                  backgroundColor: '#F2EBED', // color solo al pasar el mouse
                                },
                                '&.Mui-selected': {
                                  backgroundColor: 'transparent', //  quita el fondo cuando está seleccionado
                                },
                                '&.Mui-selected:hover': {
                                  backgroundColor: '#F2EBED', //  mantiene el hover cuando está seleccionado
                                },
                              }}
                            >
                              {name}
                            </MenuItem>
                          ))}
                        </Select>

                      </FormControl>


                    )}
                  </Box>
                )}

                {/*Caja visual para archivos subidos en (Archivo cargado / Seleccionar datos)*/}
                {!postCargaActiva && !mostrarValidacionCP && uploadedFile && (
                  <Box
                    sx={{
                      position: "absolute", width: "312px", height: "305px", borderRadius: '15px', marginBottom: "-10px",
                      border: "1px solid #E6E4E4", marginLeft: "20px", marginTop: "-5px", pointerEvents: "none",
                    }}
                  >
                    <Divider sx={{
                      width: 'calc(100% + 0px)', marginTop: '240px',
                    }} />
                  </Box>
                )}
                {/*Teléfonos y Variables en (Archivo cargado / Seleccionar datos)*/}
                {!postCargaActiva && !mostrarValidacionCP && uploadedFile && (
                  <Box sx={{
                    width: 400, height: 305, border: '1px solid #E0E0E0', borderRadius: '12px', padding: '20px',
                    marginTop: '-5px', fontFamily: 'Poppins'
                  }}>
                    <Tabs
                      value={selectedTab}
                      onChange={(_, newValue) => setSelectedTab(newValue)}
                      indicatorColor="secondary"
                      textColor="inherit"
                      sx={{
                        borderBottom: '1px solid #D9B4C3',
                        marginTop: '-20px',
                        marginBottom: '14px',
                        '.MuiTabs-flexContainer': {
                          width: '100%'
                        },
                        '.MuiTab-root': {
                          fontFamily: 'Poppins',
                          fontWeight: 600,
                          fontSize: '14px', letterSpacing: '0.96px',
                          textTransform: 'none',
                          color: '#7B354D',
                          paddingBottom: '6px',
                          flex: 1, // esto separa
                          justifyContent: 'center',
                          marginBottom: '10px',
                          '&:hover': {
                            backgroundColor: 'transparent',
                          },
                        },
                        '.Mui-selected': {
                          backgroundColor: 'transparent',
                        },
                      }}
                    >
                      <Tab label="Teléfonos" value="telefonos" />
                      <Tab label="Variables" value="variables" />
                    </Tabs>



                    <DragDropContext onDragEnd={handleDragEnd}>
                      <Droppable droppableId="columns-droppable">
                        {(provided) => (
                          <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ maxHeight: '192px', overflowY: 'auto' }}>
                            {currentSelected.map((col, index) => {
                              const isDisabled = selectedTab === 'telefonos' ? selectedVariables.includes(col) : selectedTelefonos.includes(col);
                              const toggleValue = () => {
                                const updater = selectedTab === 'telefonos' ? setSelectedTelefonos : setSelectedVariables;
                                updater(currentSelected.filter(c => c !== col));
                              };
                              return (
                                <Draggable key={col} draggableId={col} index={index}>
                                  {(provided) => (
                                    <Box
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      sx={{
                                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                        border: '1px solid #A46F80', borderRadius: '4px', padding: '6px 12px',
                                        marginBottom: '10px', backgroundColor: '#F2EBED', width: '318px',
                                        height: "40px", cursor: 'grab'
                                      }}
                                    >
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Checkbox checked onChange={toggleValue}
                                          icon={
                                            <Box sx={{
                                              width: 24,
                                              height: 24,
                                              border: '2px solid #8F4E63',
                                              borderRadius: '2px',
                                            }}
                                            />
                                          }
                                          checkedIcon={
                                            <Box sx={{
                                              width: '24px',
                                              height: '24px',
                                              position: 'relative',
                                              marginTop: '0px',
                                              marginLeft: '0px',
                                            }}
                                            >
                                              <img src={IconCheckBox1} alt="Seleccionado"
                                                style={{ width: '24px', height: '24px' }} />
                                            </Box>
                                          }
                                          sx={{ '&.Mui-checked': { color: '#7B354D' } }} />
                                        <Tooltip
                                          title={col.length > 20 ? col : ""}
                                          arrow placement="top"
                                          disableHoverListener={col.length <= 20}
                                          componentsProps={{
                                            tooltip: {
                                              sx: {
                                                backgroundColor: "rgb(43, 42, 42)",
                                                color: "#cecece",
                                                fontFamily: "Poppins, sans-serif",
                                                fontSize: "12px",
                                                padding: "8px 16px",
                                                borderRadius: "8px",
                                                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.4)"
                                              }
                                            },
                                            arrow: {
                                              sx: {
                                                color: "rgba(0, 0, 0, 0.8)"
                                              }
                                            }
                                          }}
                                          PopperProps={{
                                            modifiers: [
                                              {
                                                name: 'offset',
                                                options: {
                                                  offset: [0, -8]
                                                }
                                              }
                                            ]
                                          }}
                                        >
                                          <Typography sx={{
                                            fontFamily: 'Poppins', fontSize: '16px', color: "#8F4D63",
                                            maxWidth: "190px",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                          }}>
                                            {col}
                                          </Typography>
                                        </Tooltip>
                                      </Box>
                                      <DragIndicatorIcon sx={{ fontSize: '18px', color: '#576771', cursor: 'grab', width: '24px', height: "24px" }} />
                                    </Box>
                                  )}
                                </Draggable>
                              );
                            })}
                            {provided.placeholder}

                            {columnsToRender
                              .filter(col => !currentSelected.includes(col))
                              .map((col) => {
                                const isDisabled = selectedTab === 'telefonos'
                                  ? selectedVariables.includes(col)
                                  : selectedTelefonos.includes(col);

                                const toggleValue = () => {
                                  const updater = selectedTab === 'telefonos' ? setSelectedTelefonos : setSelectedVariables;
                                  updater([...currentSelected, col]);
                                };

                                return (
                                  <Box
                                    key={col}
                                    sx={{
                                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                      border: '1px solid #786F72', borderRadius: '4px', padding: '6px 12px',
                                      marginBottom: '10px', backgroundColor: '#FFF', width: '318px',
                                      opacity: isDisabled ? 0.6 : 1, height: "40px",
                                    }}
                                  >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, }}>
                                      <Checkbox checked={false} onChange={toggleValue} disabled={isDisabled}
                                        icon={
                                          isDisabled ? (
                                            <img
                                              src={IconCheckBox1}
                                              alt="Checkbox deshabilitado"
                                              style={{
                                                width: 24,
                                                height: 24,
                                                opacity: 0.5,
                                                filter: "grayscale(100%)",
                                              }}
                                            />
                                          ) : (
                                            undefined
                                          )}
                                        sx={{ '&.Mui-checked': { color: '#7B354D' } }}
                                      />

                                      <Tooltip
                                        title={col.length > 20 ? col : ""}
                                        arrow placement="top"
                                        disableHoverListener={col.length <= 20}
                                        componentsProps={{
                                          tooltip: {
                                            sx: {
                                              backgroundColor: "rgb(43, 42, 42)",
                                              color: "#cecece",
                                              fontFamily: "Poppins, sans-serif",
                                              fontSize: "12px",
                                              padding: "8px 16px",
                                              borderRadius: "8px",
                                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.4)"
                                            }
                                          },
                                          arrow: {
                                            sx: {
                                              color: "rgba(0, 0, 0, 0.8)"
                                            }
                                          }
                                        }}
                                        PopperProps={{
                                          modifiers: [
                                            {
                                              name: 'offset',
                                              options: {
                                                offset: [0, -8]
                                              }
                                            }
                                          ]
                                        }}
                                      >
                                        <Typography sx={{
                                          fontFamily: 'Poppins', fontSize: '16px', color: "#574B4F", opacity: 0.9,
                                          maxWidth: "190px",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                          whiteSpace: "nowrap",
                                        }}>
                                          {col}
                                        </Typography>
                                      </Tooltip>
                                    </Box>
                                    <DragIndicatorIcon sx={{ fontSize: '18px', color: '#576771', width: '24px', height: "24px", fontFamily: "Poppins", opacity: 0.8 }} />
                                  </Box>
                                );
                              })}
                          </Box>
                        )}
                      </Droppable>
                    </DragDropContext>
                  </Box>
                )}

                {/*Validación de código postal*/}
                {mostrarValidacionCP && !postCargaActiva && (
                  <>
                    <Box
                      sx={{
                        position: "absolute", width: "268px", height: "305px", borderRadius: '15px', marginBottom: "-10px",
                        border: "1px solid #E6E4E4", marginTop: "-5px", pointerEvents: "none", marginLeft: "4px"
                      }}
                    >
                      <Divider sx={{
                        width: 'calc(100% + 0px)', marginTop: '240px',
                      }} />
                    </Box>
                    <Box
                      sx={{
                        position: "absolute",
                        width: "454px", height: "305px", borderRadius: '15px', marginBottom: "0px",
                        border: "1px solid #E6E4E4", marginTop: "-5px", marginLeft: "290px",
                        //backgroundColor: "red"
                      }}
                    ></Box>

                    {/*Texto, select y Chechbox de código postal*/}
                    <Box sx={{
                      display: "flex", overflowX: "hidden",
                      flexDirection: "column",
                      gap: 2, width: "454px", height: "305px", marginTop: "4px", marginLeft: "-16px",
                      //backgroundColor: "red"
                    }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "flex-start",
                          width: "100%",
                          padding: '14px'
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: 500,
                            fontSize: "16px",
                            fontFamily: "Poppins, sans-serif",
                            color: "#574B4F",
                            textAlign: "left",
                          }}
                        >
                          Selecciona la columna con el código postal (CP)<br />
                          de cada registro. Los CP válidos deberán<br />
                          encontrarse en el rango de 01000 a 99998.
                        </Typography>
                      </Box>

                      <FormControl fullWidth
                        disabled={sinCodigoPostal}
                        sx={{
                          width: "420px",
                          alignSelf: "center",
                        }}>
                        <Select
                          value={selectPostalCode}
                          error={cpSelectError}
                          onChange={(e) => {
                            handleCpColumnChange(e.target.value);
                          }}
                          displayEmpty
                          renderValue={(selected) =>
                            selected ? (
                              <span
                                style={{
                                  color: "#786E71",
                                  fontFamily: "Poppins, sans-serif",
                                  fontSize: "12px",
                                }}
                              >
                                {selected}
                              </span>
                            ) : (
                              <span
                                style={{
                                  color: "#786E71",
                                  fontFamily: "Poppins, sans-serif",
                                  fontSize: "12px",
                                }}
                              >
                                Seleccionar
                              </span>
                            )
                          }
                          sx={{
                            color: "#786E71",
                            width: "420px",
                            height: "40px",
                            borderRadius: "8px",
                            backgroundColor: sinCodigoPostal ? "#E3E2E2" : "#FFFFFF",
                            fontFamily: "Poppins",
                            fontSize: "12px",
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: cpSelectError ? "#EF5466" : "#D9D9D9",
                            },
                            "&:hover .MuiOutlinedInput-notchedOutline": {
                              borderColor: cpSelectError ? "#EF5466" : "#8F4D63",
                            },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                              borderColor: cpSelectError ? "#EF5466" : "#8F4D63",
                            },
                          }}
                        >
                          <MenuItem
                            value=""
                            sx={{
                              fontFamily: 'Poppins, sans-serif',
                              fontSize: '12px',
                              color: '#9B9295',
                              '&:hover': {
                                backgroundColor: '#F2EBED',
                              },
                              '&.Mui-selected': {
                                backgroundColor: 'transparent',
                              },
                              '&.Mui-selected:hover': {
                                backgroundColor: '#F2EBED',
                              },
                            }}
                          >
                            Seleccionar
                          </MenuItem>

                          {columns
                            .filter(col => !selectedTelefonos.includes(col))
                            .map((col) => (
                              <MenuItem
                                key={col}
                                value={col}
                                sx={{
                                  fontFamily: 'Poppins, sans-serif',
                                  fontSize: '12px',
                                  color: '#574B4F',
                                  '&:hover': {
                                    backgroundColor: '#F2EBED',
                                  },
                                  '&.Mui-selected': {
                                    backgroundColor: 'transparent',
                                  },
                                  '&.Mui-selected:hover': {
                                    backgroundColor: '#F2EBED',
                                  },
                                }}
                              >
                                {col}
                              </MenuItem>
                            ))}
                        </Select>
                        {cpSelectError && cpSelectErrorMessage && (
                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              fontSize: "12px",
                              color: "#EF5466",
                              marginTop: "6px",
                              marginLeft: "16px",
                              lineHeight: "18px",
                              maxWidth: "360px",
                            }}
                          >
                            {cpSelectErrorMessage}
                          </Typography>
                        )}
                      </FormControl>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          width: "100%",
                          mt: 0.5, ml: 1.2
                        }}
                      >
                        {/* Checkbox */}
                        <Checkbox
                          checked={sinCodigoPostal}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setSinCodigoPostal(checked);

                            if (checked) {
                              setSelectPostalCode("");
                            }
                          }}
                          checkedIcon={
                            <Box sx={{
                              width: '24px',
                              height: '24px',
                              position: 'relative',
                            }}
                            >
                              <img src={IconCheckBox1} alt="Seleccionado"
                                style={{ width: '24px', height: '24px' }} />
                            </Box>
                          }
                        />
                        <Typography
                          sx={{
                            fontWeight: 500,
                            fontSize: "13px",
                            fontFamily: "Poppins, sans-serif",
                            color: sinCodigoPostal ? "#8F4D63" : "#574B4F",
                            textAlign: "left",
                            lineHeight: "18px",
                          }}
                        >
                          No cuento con dato de código postal, acepto que la<br />
                          validación de horarios será mi responsabilidad.
                        </Typography>
                      </Box>
                    </Box>
                  </>
                )}
                {/*Box con Estados y Registros (Detalle de carga)*/}
                {postCargaActiva && estadisticasCarga && (
                  <Box sx={{
                    position: "relative", width: "1000px",
                    minHeight: "500px", // altura fija
                    backgroundColor: "#FFFFFF",
                    overflowY: "auto",
                    overflowX: "hidden"
                  }}>
                    <Box sx={{
                      width: '708px', height: '55px',
                      marginLeft: "20px",
                      borderTop: "1px solid #E6E4E4",
                      borderRight: "1px solid #E6E4E4",
                      borderLeft: "1px solid #E6E4E4",
                      borderBottom: "none",
                      borderRadius: "12px 12px 0 0",
                    }}>
                      <Typography sx={{
                        marginLeft: 2.8, mt: 1.5, mb: "16px",
                        fontFamily: 'Poppins', color: '#330F1B', fontWeight: 500, fontSize: '18px',
                      }}>
                        Detalles de Carga
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        flexWrap: 'wrap', border: "1px solid #E6E4E4", marginLeft: "20px",
                        width: '708px', height: '463px', gap: "2px",
                        borderRadius: "0 0 12px 12px",
                      }}
                    >
                      <Box sx={{
                        width: "200px", height: "200px", display: "flex", flexDirection: "column",
                        alignItems: "center", marginLeft: "-51px", marginTop: "16px"
                      }}>
                        <Box
                          marginBottom={'0px'}
                          marginTop={'0px'}
                          marginRight={"20px"}
                          onClick={(e) => {
                            e.stopPropagation();
                            return;
                          }}
                          onDragOver={(e) => {
                            e.preventDefault();
                            e.dataTransfer.dropEffect = "none";
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            return;
                          }}
                          sx={{
                            justifyContent: fileSuccess ? 'flex-start' : 'center',
                            width: '200px',
                            cursor: 'default',
                          }}
                        >
                          <Box
                            sx={{
                              width: '200px',
                              height: '200px',
                              minWidth: '200px',    // ← fuerza el tamaño mínimo
                              minHeight: '200px',   // ← fuerza el tamaño mínimo
                              maxWidth: '200px',    // ← evita que crezca más
                              maxHeight: '200px',   // ← evita que crezca más
                              border: fileError
                                ? '2px solid #EF5466'
                                : fileSuccess
                                  ? '2px solid #8F4E63CC'
                                  : '2px dashed #D9B4C3',
                              backgroundColor: fileError
                                ? '#FFF4F5'
                                : fileSuccess
                                  ? '#E5CBD333'
                                  : 'transparent',
                              borderRadius: '8px',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center',
                              alignItems: 'center',
                              textAlign: 'center',
                              fontFamily: 'Poppins',
                              fontSize: '13px',
                              color: '#330F1B',
                              cursor: 'default',
                              px: 1,
                              marginLeft: fileSuccess ? '80px' : '380px',
                            }}
                          >
                            {/*Tooltip */}
                            <Box
                              sx={{
                                marginTop: "-42px",
                                marginRight: '-148px',
                                width: 24,
                                height: 24,

                              }}
                            >
                              <Tooltip
                                placement="right"
                                title={
                                  fileError ? (
                                    <Box sx={{ fontFamily: 'Poppins', fontSize: '14px', color: '#EF5466', opacity: 0.7 }}>
                                      Solo se permiten archivos .xlsx
                                    </Box>
                                  ) : (
                                    <Box sx={{ fontFamily: 'Poppins', fontSize: '14px', color: '#000000', opacity: 0.7 }}>
                                      · El archivo debe ser Excel (.xls/.xlsx)<br />
                                      · La primera columna debe contener<br />
                                      el ID de cada registro<br />
                                      · Los teléfonos y datos adicionales<br />
                                      pueden presentarse en cualquier<br />
                                      orden<br />
                                      · Las columnas deben contar con el<br />
                                      formato de texto o dato general
                                    </Box>
                                  )
                                }
                                componentsProps={{
                                  tooltip: {
                                    sx: {
                                      backgroundColor: "#FFFFFF",
                                      borderRadius: "8px",
                                      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                                      padding: "8px 12px",
                                      fontSize: "14px",
                                      fontFamily: "Poppins",
                                      color: "#000000",
                                      whiteSpace: "pre-line",
                                      transform: "translate(-5px, -5px)",
                                      borderColor: "#00131F3D",
                                      borderStyle: "solid",
                                      borderWidth: "1px"
                                    }
                                  }
                                }}
                                PopperProps={{
                                  modifiers: [
                                    {
                                      name: 'offset',
                                      options: {
                                        offset: [104, -30]
                                      }
                                    }
                                  ]
                                }}
                              >
                                <img
                                  src={fileError ? infoiconerror : infoicon}
                                  alt="estado"
                                  style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                                />
                              </Tooltip>
                              {!postCargaActiva && uploadedFile && (
                                <Tooltip title="Eliminar" arrow placement="top"
                                  componentsProps={{
                                    tooltip: {
                                      sx: {
                                        backgroundColor: "rgba(0, 0, 0, 0.8)",
                                        color: "#CCC3C3",
                                        fontFamily: "Poppins, sans-serif",
                                        fontSize: "12px",
                                        padding: "6px 8px",
                                        borderRadius: "8px",
                                        boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                                      }
                                    },
                                    arrow: {
                                      sx: {
                                        color: "rgba(0, 0, 0, 0.8)"
                                      }
                                    }
                                  }}
                                  PopperProps={{
                                    modifiers: [
                                      {
                                        name: 'offset',
                                        options: {
                                          offset: [0, -8]
                                        }
                                      }
                                    ]
                                  }}
                                >
                                  <IconButton
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setUploadedFile(null);
                                      setFileSuccess(false);
                                      setFileError(false);
                                      setBase64File('');
                                      setUploadedFileBase64('');
                                      if (fileInputRef.current) {
                                        fileInputRef.current.value = '';
                                      }
                                    }}
                                    sx={{
                                      mt: 8,
                                      marginLeft: "0px",
                                      width: 24,
                                      height: 24,
                                      padding: 0,
                                    }}
                                  >
                                    <img src={Thrashicon} alt="Eliminar archivo" style={{ width: 24, height: 24 }} />
                                  </IconButton>
                                </Tooltip>
                              )}

                            </Box>

                            <input
                              type="file"
                              hidden
                              ref={fileInputRef}
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  setUploadedFile(file);
                                  handleManageFile(file);
                                }
                              }}
                            />

                            <Box sx={{ width: '142px', height: '100px' }}>
                              <img
                                src={
                                  fileError
                                    ? IconCloudError
                                    : fileSuccess
                                      ? CloudCheckedIcon
                                      : UpCloudIcon
                                }
                                alt="estado archivo"
                                style={{ marginBottom: '8px', width: "72px", height: "48px" }}
                              />

                              <Typography
                                sx={{
                                  fontWeight: 600,
                                  fontFamily: 'Poppins',
                                  color: '#330F1B',
                                  fontSize: '14px',
                                  opacity: !fileError && !fileSuccess ? 0.6 : 1,
                                }}
                              >
                                {fileError
                                  ? 'Archivo inválido'
                                  : fileSuccess
                                    ? 'Archivo cargado'
                                    : 'Subir archivo'}
                              </Typography>

                              <Typography
                                sx={{
                                  fontFamily: 'Poppins',
                                  fontSize: '12px',
                                  color: '#574B4F',
                                  opacity: 0.7,
                                  textAlign: 'center',
                                  wordBreak: 'break-word',
                                  maxWidth: '142px',
                                }}
                              >
                                {fileSuccess && uploadedFile
                                  ? uploadedFile.name.length > 30
                                    ? `${uploadedFile.name.slice(0, 30)}...`
                                    : uploadedFile.name
                                  : 'Arrastre un archivo aquí, o selecciónelo.'}
                              </Typography>
                              {fileSuccess && (
                                <Typography
                                  sx={{
                                    fontFamily: 'Poppins',
                                    fontSize: '12px',
                                    color: '#574B4F',
                                    opacity: 0.7,
                                    textAlign: 'center',
                                    mt: '4px'
                                  }}
                                >
                                  Total de registros: {excelData.length}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          display: 'flex',
                          flexWrap: 'wrap', height: "220px",
                          width: '464px', marginTop: "16px", marginLeft: "86px",
                          //backgroundColor: "blue"
                        }}
                      >
                        {/* Box 1 de textos - Estados 1*/}
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: "188px",
                            height: "74px", mr: 1
                          }}
                        >
                          <Typography sx={{
                            fontWeight: 600, fontSize: '14px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Estado
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Cargados
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >No cargados
                          </Typography>
                        </Box>

                        {/* Box 2 de textos - Registros */}
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: "90px",
                            height: "74px", mr: 1
                          }}
                        >
                          <Typography sx={{
                            fontWeight: 600, fontSize: '14px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Registros
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          > {estadisticasCarga.registrosCargados}
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          > {estadisticasCarga.registrosFallidos}
                          </Typography>
                        </Box>

                        {/* Box 3 de textos - Porcentajes */}
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: "142px", height: "74px"
                          }}
                        >

                          <Typography sx={{
                            fontWeight: 600, fontSize: '14px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Porcentaje
                          </Typography>


                          <Box sx={{ display: 'flex', alignItems: 'center', mb: "6px" }}>
                            <LinearProgress
                              variant="determinate"
                              value={porcentajeRegistrosCargados}
                              sx={{
                                flex: 1,
                                height: 8,
                                borderRadius: 5,
                                backgroundColor: "#E2E2E2",
                                "& .MuiLinearProgress-bar": {
                                  backgroundColor: "#8F4D63",
                                },
                              }}
                            />
                            <Typography sx={{
                              minWidth: '40px', textAlign: 'right', color: "#574B4F", fontSize: "12px", fontFamily: 'Poppins, sans-serif',
                            }}>
                              {porcentajeRegistrosCargados}%
                            </Typography>
                          </Box>

                          <Box sx={{ display: 'flex', alignItems: 'center', mb: "6px" }}>
                            <LinearProgress
                              variant="determinate"
                              value={100 - porcentajeTelefonosCargados}
                              sx={{
                                flex: 1,
                                height: 8,
                                borderRadius: 5,
                                backgroundColor: "#E2E2E2",
                                "& .MuiLinearProgress-bar": {
                                  backgroundColor: "#8F4D63",
                                },
                              }}
                            />
                            <Typography sx={{
                              minWidth: '40px', textAlign: 'right', color: "#574B4F",
                              fontFamily: "Poppins", fontSize: '12px'
                            }}>
                              {100 - porcentajeTelefonosCargados}%
                            </Typography>
                          </Box>
                        </Box>

                        {/* Box 4 de textos - Estados 2*/}
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: "188px",
                            height: "74px", mt: -0, mr: 0
                          }}
                        >
                          <Typography sx={{
                            fontWeight: 600, fontSize: '14px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Estado
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Cargados
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >No cargados
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Cargados con código postal
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Cargados sin código postal
                          </Typography>
                        </Box>

                        {/* Box 5 de textos - Teléfonos */}
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: "90px",
                            height: "74px", mt: -0, marginLeft: "10px",
                          }}
                        >
                          <Typography sx={{
                            fontWeight: 600, fontSize: '14px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          >Teléfonos
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          > {estadisticasCarga.telefonosCargados}
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          > {estadisticasCarga.telefonosFallidos}
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          > {estadisticasCarga?.codigosPostalesCargados ?? 0}
                          </Typography>

                          <Typography sx={{
                            fontWeight: 500, fontSize: '12px', fontFamily: 'Poppins, sans-serif',
                            marginBottom: '6px', color: '#574B4F'
                          }}
                          > {estadisticasCarga?.codigosPostalesFallidos ?? 0}
                          </Typography>
                        </Box>

                      </Box>
                      <Divider
                        sx={{
                          position: "absolute",
                          width: 'calc(80% + 112px)',
                          marginTop: '260px',
                        }}
                      />
                      <Box sx={{
                        width: "708px", height: "30px", marginTop: "30px"
                      }}>
                        <Typography sx={{
                          fontFamily: "Poppins", fontSize: "18px", fontWeight: 500,
                          color: "#330F1B", ml: 2.8
                        }}>
                          Datos seleccionados
                        </Typography>
                      </Box>

                      <Box sx={{
                        display: 'flex', flexDirection: 'row',
                        gap: 0, marginTop: "4px", ml: "-1px", width: '%100',
                        flex: 1,
                      }}>
                        {/*Teléfonos*/}
                        <Box
                          sx={{
                            borderTop: "1px solid #E6E4E4",
                            borderRight: "1px solid #E6E4E4",
                            padding: '12px',
                            maxHeight: '137px',
                            overflowY: 'auto', width: '50%'
                          }}
                        >
                          <Typography sx={{
                            fontFamily: 'Poppins', fontWeight: 600, fontSize: '14px',
                            color: '#330F1B', mb: 1
                          }}>
                            Teléfonos
                          </Typography>

                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            {selectedTelefonosConCp.map((variable, i) => (
                              <Button
                                key={i}
                                sx={{
                                  justifyContent: 'space-between',
                                  border: '1px solid #A46F80',
                                  width: '260px', height: "40px",
                                  color: '#8F4D63',
                                  fontFamily: 'Poppins',
                                  textTransform: 'none',
                                  borderRadius: '4px',
                                  fontSize: '14px',
                                  padding: '6px 12px', backgroundColor: "#E5CBD333",
                                  '&:hover': {
                                    backgroundColor: '#F2EBED',
                                    borderColor: '#8F4D63',
                                  },
                                }}
                              >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0, ml: 1 }}>
                                  {/* <Checkbox checked={true}
                                    icon={
                                      <Box
                                        sx={{
                                          width: 24,
                                          height: 24,
                                          border: '2px solid #8F4E63',
                                          borderRadius: '2px',
                                        }}
                                      />
                                    }
                                    checkedIcon={
                                      <Box
                                        sx={{
                                          width: '24px',
                                          height: '24px',
                                          position: 'relative',
                                          marginTop: '0px',
                                          marginLeft: '0px',
                                        }}
                                      >
                                        <img
                                          src={IconCheckBox1}
                                          alt="Seleccionado"
                                          style={{ width: '24px', height: '24px' }}
                                        />
                                      </Box>
                                    }
                                    sx={{ '&.Mui-checked': { color: '#7B354D' } }} /> */}
                                  <Tooltip
                                    title={variable.length > 20 ? variable : ""}
                                    arrow placement="top"
                                    disableHoverListener={variable.length <= 20}
                                    componentsProps={{
                                      tooltip: {
                                        sx: {
                                          backgroundColor: "rgb(43, 42, 42)",
                                          color: "#cecece",
                                          fontFamily: "Poppins, sans-serif",
                                          fontSize: "12px",
                                          padding: "6px 8px",
                                          borderRadius: "8px",
                                          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.4)"
                                        }
                                      },
                                      arrow: {
                                        sx: {
                                          color: "rgba(0, 0, 0, 0.8)"
                                        }
                                      }
                                    }}
                                    PopperProps={{
                                      modifiers: [
                                        {
                                          name: 'offset',
                                          options: {
                                            offset: [0, -8]
                                          }
                                        }
                                      ]
                                    }}
                                  >
                                    <Typography sx={{
                                      fontFamily: 'Poppins', fontSize: '16px', color: "#8F4D63",
                                      maxWidth: "190px",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                    }}>
                                      {variable}
                                    </Typography>
                                  </Tooltip>
                                </Box>
                              </Button>
                            ))}
                          </Box>
                        </Box>

                        {/*Variables*/}
                        <Box
                          sx={{
                            borderTop: "1px solid #E6E4E4",
                            padding: '12px',
                            maxHeight: '137px',
                            overflowY: 'auto', width: '50%'
                          }}
                        >
                          <Typography sx={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '14px', color: '#330F1B', mb: 1 }}>
                            Variables
                          </Typography>

                          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            {selectedVariables.map((variable, i) => (
                              <Button
                                key={i}
                                sx={{
                                  justifyContent: 'space-between',
                                  border: '1px solid #A46F80',
                                  width: '260px', height: "40px",
                                  color: '#8F4D63',
                                  fontFamily: 'Poppins',
                                  textTransform: 'none',
                                  borderRadius: '4px',
                                  fontSize: '14px',
                                  padding: '6px 12px', backgroundColor: "#E5CBD333",
                                  '&:hover': {
                                    backgroundColor: '#F2EBED',
                                    borderColor: '#8F4D63',
                                  },
                                }}
                              >
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0, ml: 1 }}>
                                  {/* <Checkbox checked={true}
                                    icon={
                                      <Box
                                        sx={{
                                          width: 24,
                                          height: 24,
                                          border: '2px solid #8F4E63',
                                          borderRadius: '2px',
                                        }}
                                      />
                                    }
                                    checkedIcon={
                                      <Box
                                        sx={{
                                          width: '24px',
                                          height: '24px',
                                          position: 'relative',
                                          marginTop: '0px',
                                          marginLeft: '0px',
                                        }}
                                      >
                                        <img
                                          src={IconCheckBox1}
                                          alt="Seleccionado"
                                          style={{ width: '24px', height: '24px' }}
                                        />
                                      </Box>
                                    }
                                    sx={{ '&.Mui-checked': { color: '#7B354D' } }} /> */}
                                  <Tooltip
                                    title={variable.length > 20 ? variable : ""}
                                    arrow placement="top"
                                    disableHoverListener={variable.length <= 20}
                                    componentsProps={{
                                      tooltip: {
                                        sx: {
                                          backgroundColor: "rgb(43, 42, 42)",
                                          color: "#cecece",
                                          fontFamily: "Poppins, sans-serif",
                                          fontSize: "12px",
                                          padding: "6px 8px",
                                          borderRadius: "8px",
                                          boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.4)"
                                        }
                                      },
                                      arrow: {
                                        sx: {
                                          color: "rgba(0, 0, 0, 0.8)"
                                        }
                                      }
                                    }}
                                    PopperProps={{
                                      modifiers: [
                                        {
                                          name: 'offset',
                                          options: {
                                            offset: [0, -8]
                                          }
                                        }
                                      ]
                                    }}
                                  >
                                    <Typography sx={{
                                      fontFamily: 'Poppins', fontSize: '16px', color: "#8F4D63",
                                      maxWidth: "190px",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap",
                                    }}>
                                      {variable}
                                    </Typography>
                                  </Tooltip>
                                </Box>
                              </Button>
                            ))}
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>
            </Box>
          )}

          {activeStep === 1 && (
            <>
              {!mensajeAceptado ? (

                showUserGuide ? (

                  <Box sx={{ display: 'flex', flexDirection: 'column', }}>
                    <Box className='templates-camp-guide-box-one' sx={{ display: "flex", flexDirection: "column", justifyContent: "center", overflow: 'hidden', width: '100%', mt: 3.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', flexDirection: 'row', gap: '14px' }}>
                        <img
                          src={InfoWitheIcon}
                          alt={"info"}
                          style={{
                            width: 24,
                            height: 24,
                            alignSelf: 'flex-start',
                          }}
                        />
                        <Typography className='templates-camp-guide-text-box' sx={{ flex: 1 }}>
                          <span style={{ fontWeight: 600 }}>
                            Requisitos para el envío de mensajes
                          </span>
                          {' '}
                          Para prevenir errores en el envío, el contenido de los
                          mensajes deberá cumplir con los siguientes lineamientos:
                        </Typography>
                        <IconButton onClick={() => setShowUserGuide(false)}
                          sx={{ alignSelf: 'flex-start', padding: 0, mt: -1, mr: -1 }}>
                          <img src={CloseUserGuide} alt={"CloseGuide"} style={{ width: 24, height: 24 }} />
                        </IconButton>
                      </Box>
                    </Box>
                    <Box className='templates-camp-guide-box-two'
                      sx={{ minHeight: '292px', maxHeight: '292px', maxWidth: '762px', overflowY: 'auto', overflowX: 'hidden' }}>
                      <Box className='templates-camp-guide-text-box-two' sx={{ width: '728px', }}>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'row', gap: '12px', paddingTop: '16px', ml: 2 }}>
                          <img
                            src={CircleCheckIcon}
                            alt={"info"}
                            style={{ width: 24, height: 24 }}
                          />
                          <Typography className='templates-camp-guide-text-tree' sx={{}}>
                            La cantidad de caracteres permitidos al redactar un mensaje SMS depende del tipo de
                            codificación que se utilice y de las opciones habilitadas en la configuración de la campaña.
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'row', gap: '12px', ml: 4 }}>
                          <img
                            src={CircleCheckIcon}
                            alt={"info"}
                            style={{ width: 24, height: 24 }}
                          />
                          <Typography className='templates-camp-guide-text-tree' sx={{ whiteSpace: 'nowrap' }}>
                            Existen dos tipos de codificación:<br />
                            <Typography className='templates-camp-guide-text-tree' sx={{ whiteSpace: 'nowrap', ml: 1, mb: -2.2 }}>
                              1. GSM 7-bit: Es la codificación estándar utilizada para mensajes SMS que contienen caracteres<br />
                              convencionales, como letras sin acentos, números y símbolos compatibles con este formato.<br />
                              • Mensaje normal (sin concatenar): permite hasta 160 caracteres.<br />
                              • Mensaje concatenado: permite hasta 153 caracteres por segmento.<br /><br />

                              2. UCS-2: Es la codificación utilizada cuando el mensaje contiene caracteres especiales que no<br />
                              están contemplados en GSM 7-bit, como determinados acentos, símbolos o caracteres de<br />
                              otros idiomas.<br />
                              • Mensaje normal (sin concatenar): permite hasta 70 caracteres.<br />
                              • Mensaje concatenado: permite hasta 67 caracteres por segmento.
                            </Typography>
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'row', gap: '12px', paddingTop: '16px', ml: 2 }}>
                          <img
                            src={CircleCheckIcon}
                            alt={"info"}
                            style={{ width: 24, height: 24 }}
                          />
                          <Typography className='templates-camp-guide-text-tree' sx={{ whiteSpace: 'nowrap' }}>
                            Cada segmento tiene una capacidad de caracteres diferente, dependiendo de la codificación<br />
                            utilizada.
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignSelf: 'center', mt: -0.5 }}>
                          <Box
                            sx={{
                              width: '496px',
                              height: '134px',
                              overflow: 'hidden',
                              borderRadius: '10px',
                            }}
                          >
                            <table className="templates-camp-guide-table">
                              <colgroup>
                                <col style={{ width: '102px' }} />
                                <col style={{ width: '124px' }} />
                                <col style={{ width: '157px' }} />
                                <col style={{ width: '113px' }} />
                              </colgroup>

                              <thead>
                                <tr style={{ height: '56px' }}>
                                  <th>Codificación</th>
                                  <th>Mensaje normal</th>
                                  <th>Mensaje concatenado<br />(por segmento)</th>
                                  <th>Máximo de 3<br />segmentos</th>
                                </tr>
                              </thead>

                              <tbody>
                                <tr style={{ height: '39px' }}>
                                  <td>GSM 7-bit</td>
                                  <td>160</td>
                                  <td>153</td>
                                  <td>459</td>
                                </tr>

                                <tr style={{ height: '39px' }}>
                                  <td>UCS-2</td>
                                  <td>70</td>
                                  <td>67</td>
                                  <td>201</td>
                                </tr>
                              </tbody>
                            </table>
                          </Box>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'row', gap: '12px', paddingTop: '16px', ml: 2 }}>
                          <img
                            src={CircleCheckIcon}
                            alt={"info"}
                            style={{ width: 24, height: 24 }}
                          />
                          <Typography className='templates-camp-guide-text-tree' sx={{ whiteSpace: 'nowrap', mt: -2 }}>
                            Durante la redacción, el sistema actualizará el contador de caracteres para indicar la cantidad<br />
                            disponible y descontar los caracteres utilizados, considerando la codificación y las opciones<br />
                            habilitadas.
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                  </Box>

                ) : (


                  <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", overflow: 'hidden' }}>

                    {!showCampaignDemo && (
                      <Box className='templates-camp-guide-box ' sx={{ maxHeight: '95px', width: '100%', mt: 4 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', maxWidth: '524px', maxHeight: '63px' }}>
                          <Typography className='templates-camp-guide-text' sx={{ fontWeight: 600 }}>
                            Requisitos para el envío de mensajes
                          </Typography>
                          <Typography className='templates-camp-guide-text' sx={{ fontWeight: 500 }}>
                            Para prevenir errores en el envío, el contenido de los mensajes deberá
                            cumplir con los siguientes lineamientos.
                          </Typography>
                        </Box>
                        <Box className='templates-camp-guide-button' sx={{ display: 'flex', flexDirection: 'row', minWidth: '196px' }}>
                          <img
                            src={InfoWitheIcon}
                            alt={"info"}
                            style={{ width: 24, height: 24 }}
                          />
                          <Typography className='templates-camp-guide-button-text' sx={{ whiteSpace: 'nowrap', mr: -0.5 }}>
                            Guía de  uso
                          </Typography>
                          <IconButton onClick={() => handleDemoComplete()}>
                            <img
                              src={OpenUserGuideIcon}
                              alt={"Open"}
                              style={{ width: 16, height: 16 }}
                            />
                          </IconButton>
                        </Box>
                      </Box>)}

                    <Typography sx={{
                      fontFamily: 'Poppins', fontSize: '18px', color: '#330F1B', textAlign: "center", mb: 2,
                      mt: 4,
                    }}>
                      Seleccionar el tipo de mensaje.
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "center", gap: 5 }}>

                      <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", }}>
                        <Box sx={{ border: "2px solid #9B929599", borderRadius: "8px", width: "160px", height: "160px" }}
                        >
                          <FormControlLabel
                            value="escrito"
                            control={
                              <Radio
                                checked={tipoMensaje === "escrito"}
                                onChange={() => setTipoMensaje("escrito")}
                                sx={{
                                  color: "#574B4F",
                                  '&.Mui-checked': {
                                    color: "#8F4D63",
                                  },
                                }}
                              />
                            }
                            label={
                              <Box sx={{
                                textAlign: "center", p: 2, mb: 6,
                                borderColor: tipoMensaje === "escrito" ? "#8F4D63" : "#ccc",
                                borderRadius: "12px", width: 120
                              }}>
                                <Typography variant="h6" sx={{
                                  color: "#8F4D63", marginLeft: "-180px",
                                  fontWeight: 600, fontSize: "30px"
                                }}>
                                  Abc|
                                </Typography>
                              </Box>
                            }
                            labelPlacement="bottom"
                            sx={{
                              marginLeft: "110px",
                              alignItems: 'flex-start',
                            }}
                          />

                        </Box>
                        <Box>
                          <Typography sx={{ fontFamily: "Poppins", fontWeight: 500, color: "#574B4F", mt: 2, textAlign: "center" }}>
                            Escrito + variables
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "center", }}>
                        <Box sx={{ border: "2px solid #9B929599", borderRadius: "8px", width: "160px", height: "160px" }}>
                          <FormControlLabel
                            value="plantilla"
                            control={
                              <Radio checked={tipoMensaje === "plantilla"}
                                onChange={() => setTipoMensaje("plantilla")}
                                sx={{
                                  marginRight: "-113px", marginTop: "-2px", marginBottom: "4px",
                                  color: "#574B4F",
                                  '&.Mui-checked': {
                                    color: "#8F4D63",
                                  },
                                }}
                              />}
                            label={
                              <Box sx={{
                                textAlign: "center", p: 2, border: "3px solid",
                                borderColor: tipoMensaje === "plantilla" ? "#8F4D63" : "#8F4D63",
                                borderRadius: "6px", width: "123px", height: "37px", mt: 2, mb: 8, marginLeft: "1px"
                              }}>
                                <Box sx={{ marginLeft: "70px", marginTop: "-12px", }}>
                                  <img
                                    src={IconArrowDown1}
                                    alt="ArrowDown"
                                    style={{
                                      fontSize: 32, color: "#8F4D63",
                                      width: 24,
                                      height: 24,
                                    }}
                                  />
                                </Box>
                              </Box>
                            }
                            labelPlacement="bottom"
                          />
                        </Box>
                        <Box>
                          <Typography sx={{ fontFamily: "Poppins", fontWeight: 500, color: "#574B4F", mt: 2, textAlign: "center" }}>
                            Plantilla
                          </Typography>
                        </Box>
                      </Box>
                    </Box>

                  </Box>

                )

              ) : tipoMensaje === "escrito" ? (
                <Box sx={{
                  display: 'flex', flexDirection: 'column',
                  overflowX: "hidden",
                  marginTop: "20px",
                }}>
                  {/* Componente editor de mensaje */}
                  <DynamicCampaignText
                    variables={selectedVariables}
                    value={mensajeTexto}
                    onChange={(value) => setMensajeTexto(removeAccents(value))}
                    allowConcatenation={allowConcatenation}
                    allowSpecialCharacters={allowSpecialCharacters}
                    sampleData={sampleData}
                  />

                  {/* Opciones adicionales debajo */}
                  <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "flex-start", width: "100%", height: '100%' }}>
                    <Box sx={{
                      display: 'flex',
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      width: '528px',
                      mt: 1
                    }}>

                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          justifyContent: 'flex-start',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Checkbox
                            icon={
                              <img src={CheckboxDefault} alt="UnChecked" style={{ width: 20, height: 20, }} />
                            }
                            checkedIcon={
                              <img src={CheckboxSelect} alt="Checked" style={{ width: 20, height: 20 }} />
                            }
                            sx={{
                              p: 0.5,
                              color: "#8A8185",
                              "&.Mui-checked": { color: "#8F4D63" },
                            }}
                          />
                          <Typography className='templates-text' sx={{ color: '#574B4F' }}>
                            Acortar URLs en el mensaje
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Checkbox checked={saveAsTemplate} onChange={(e) => setSaveAsTemplate(e.target.checked)}
                            icon={
                              <img src={CheckboxDefault} alt="UnChecked" style={{ width: 20, height: 20, }} />
                            }
                            checkedIcon={
                              <img src={CheckboxSelect} alt="Checked" style={{ width: 20, height: 20 }} />
                            }
                            sx={{
                              p: 0.5,
                              color: "#8A8185",
                              "&.Mui-checked": { color: "#8F4D63" },
                            }}
                          />
                          <Typography className='templates-text' sx={{ color: saveAsTemplate ? '#8F4D63' : '#574B4F' }}>
                            Guardar como plantilla
                          </Typography>
                        </Box>

                      </Box>

                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'flex-start',
                          justifyContent: 'flex-start',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>

                          <Checkbox checked={allowConcatenation} onChange={(e) => setAllowConcatenation(e.target.checked)}
                            icon={
                              <img src={CheckboxDefault} alt="UnChecked" style={{ width: 20, height: 20 }} />
                            }
                            checkedIcon={
                              <img src={CheckboxSelect} alt="Checked" style={{ width: 20, height: 20 }} />
                            }
                            sx={{
                              p: 0.5,
                              color: "#8A8185",
                              "&.Mui-checked": { color: "#8F4D63" },
                            }}
                          />
                          <Typography className='templates-text' sx={{ color: allowConcatenation ? '#8F4D63' : '#574B4F' }}>
                            Mensaje concatenado
                          </Typography>

                          <Tooltip
                            title={
                              <Box className='templates-tooltip-one'>
                                <Typography className='templates-tooltip-two'>
                                  Mensaje con más de 160<br />
                                  caracteres que se divide en 3<br />
                                  partes. Cada parte se cobra<br />
                                  por separado.
                                </Typography>
                              </Box>
                            }
                            placement="top"
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "transparent",
                                  padding: 0,

                                },
                              },
                            }}
                          >
                            <img src={infoicon} alt={"info"} style={{ width: 24, height: 24 }} />
                          </Tooltip>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <Checkbox checked={allowSpecialCharacters} onChange={(e) => setAllowSpecialCharacters(e.target.checked)}
                            icon={
                              <img src={CheckboxDefault} alt="UnChecked" style={{ width: 20, height: 20, }} />
                            }
                            checkedIcon={
                              <img src={CheckboxSelect} alt="Checked" style={{ width: 20, height: 20 }} />
                            }
                            sx={{
                              p: 0.5,
                              color: "#8A8185",
                              "&.Mui-checked": { color: "#8F4D63" },
                            }}
                          />
                          <Typography className='templates-text' sx={{ color: allowSpecialCharacters ? '#8F4D63' : '#574B4F' }}>
                            Caracteres especiales
                          </Typography>
                          <Tooltip
                            title={
                              <Box className='templates-tooltip-one'>
                                <Typography className='templates-tooltip-two'>
                                  Límite de 70 caracteres por<br />
                                  mensaje: aplicable al<br />
                                  ingresar tildes, símbolos o<br />
                                  caracteres especiales.
                                </Typography>
                              </Box>
                            }
                            placement="top"
                            componentsProps={{
                              tooltip: {
                                sx: {
                                  backgroundColor: "transparent",
                                  padding: 0,

                                },
                              },
                            }}
                          >
                            <img src={infoicon} alt={"info"} style={{ width: 24, height: 24 }} />
                          </Tooltip>
                        </Box>

                      </Box>

                    </Box>

                    {saveAsTemplate && (
                      <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "flex-start", minWidth: "380px", maxWidth: "380px" }}>
                        <Typography
                          sx={{
                            fontFamily: "Poppins",
                            fontWeight: 500,
                            fontSize: "14px",
                            mt: 1, mb: 1,
                            color: saveAsTemplate ? "#574B4F" : "#939393ff",
                          }}>
                          Nombre
                        </Typography>

                        <TextField
                          fullWidth
                          placeholder="Nombre de la plantilla"
                          disabled={!saveAsTemplate}
                          InputProps={{
                            endAdornment: (
                              <InputAdornment position="end">
                                <Tooltip
                                  title={
                                    <Box
                                      sx={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                                        padding: "8px 12px",
                                        fontSize: "14px",
                                        fontFamily: "Poppins",
                                        color: "#574B4F",
                                        whiteSpace: "pre-line",
                                        transform: "translate(0px, -15px)",
                                        borderColor: "#00131F3D",
                                        borderStyle: "solid",
                                        borderWidth: "1px"
                                      }}
                                    >
                                      <>
                                        • Solo caracteres alfabéticos<br />
                                        • Longitud máxima de 40<br />
                                        caracteres
                                      </>
                                    </Box>
                                  }
                                  placement="bottom-end"
                                  componentsProps={{
                                    tooltip: {
                                      sx: {
                                        backgroundColor: "transparent",
                                        padding: 0,

                                      },
                                    },
                                  }}
                                >
                                  <img src={infoicon} alt="info" style={{ width: 24, height: 24, marginLeft: "-30px" }} />
                                </Tooltip>
                              </InputAdornment>
                            ),
                          }}
                          onChange={(e) => setTemplateName(e.target.value)}
                          sx={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            '& .MuiOutlinedInput-root': {
                              fontSize: "14px",
                              paddingRight: "8px",
                            },
                            '& .MuiOutlinedInput-input': {
                              fontFamily: 'Poppins, sans-serif',
                              '&::placeholder': {
                                fontFamily: 'Poppins, sans-serif',
                                color: '#A1A1A1',
                                opacity: 1,
                              },
                            },
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </Box>
              ) : (
                // 🔵 CONTENIDO PLANTILLA
                <Box sx={{ display: 'flex', flexDirection: "column", alignItems: "flex-start", width: "100%", height: '100%', padding: '24px 0px 0px 0px' }}>
                  <TemplateViewer
                    templates={templates}
                    value={mensajeTexto}
                    onChange={setMensajeTexto}
                    onSelectTemplateId={(id) => {
                      const tpl = templates.find(t => t.id === id);
                      setSelectedTemplate(tpl);
                    }}
                    dynamicVariables={selectedVariables}

                  />
                </Box>
              )}
            </>
          )}
          {/* Configuraciones Avanzadas en crar campaña SMS*/}
          {activeStep === 2 && (
            <Box sx={{
              mt: 2.5,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center',
              minHeight: "200px",
              width: "680px",
              overflowY: 'auto',
            }}>
              <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                alignSelf: 'flex-start',
                ml: 7
              }}>


                <Typography sx={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '18px', mb: 2, mt: 0.5 }}>
                  Configuraciones avanzadas
                </Typography>
                <RadioGroup
                  row
                  value={tipoNumero}
                  onChange={(e) => setTipoNumero(e.target.value)}
                  sx={{ mb: 1, }}
                >
                  <FormControlLabel
                    value="corto"
                    control={
                      <Radio
                        sx={{
                          color: '#330F1B',
                          '&.Mui-checked': {
                            color: '#8F4D63',
                          },
                        }}
                      />
                    }
                    label="Número corto"
                    sx={{
                      mr: 4,
                      '& .MuiFormControlLabel-label': {
                        fontFamily: 'Poppins',
                        color: tipoNumero === 'corto' ? '#8F4D63' : '#330F1B',
                      },
                    }}
                  />
                  <FormControlLabel
                    value="largo"
                    control={
                      <Radio
                        sx={{
                          color: '#330F1B',
                          '&.Mui-checked': {
                            color: '#8F4D63',
                          },
                        }}
                      />
                    }
                    label="Número largo"
                    sx={{
                      '& .MuiFormControlLabel-label': {
                        fontFamily: 'Poppins',
                        color: tipoNumero === 'largo' ? '#8F4D63' : '#330F1B',
                      },
                    }}
                  />
                </RadioGroup>
              </Box>
              {/*Mensaje flash box*/}
              <Box
                sx={{
                  position: 'relative',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center', width: "584px", height: "57px",
                  border: '1px solid #E6E4E4',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  opacity: tipoNumero === 'largo' ? 0.5 : 1,
                  backgroundColor: flashEnabled ? '#FFFFFF' : '#FFFFFF',
                  mb: 2,
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
                  <Typography
                    sx={{
                      fontFamily: 'Poppins',
                      fontSize: '16px',
                      fontWeight: 500,
                      color: '#330F1B',
                    }}
                  >
                    Mensaje flash
                  </Typography>

                </Box>
                <Switch
                  checked={flashEnabled}
                  disabled={tipoNumero === 'largo'}
                  onChange={(e) => setFlashEnabled(e.target.checked)}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#8F4D63',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#8F4D63',
                    },
                  }}
                />
              </Box>
              {/*Personalizar ANI box*/}
              <Box
                sx={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  width: "584px",
                  border: '1px solid #D6CED2',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: aniEnabled ? '#FFFFFF' : '#FFFFFF',
                  opacity: tipoNumero === 'corto' ? 0.5 : 1,
                  mb: 2,
                  gap: 1,
                }}
              >
                {/* Primer bloque: texto + tooltip + switch */}
                <Box sx={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',

                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#330F1B',
                      }}
                    >
                      Personalizar ANI
                    </Typography>
                    <Tooltip
                      placement="right"
                      title={(
                        <Box sx={{
                          fontFamily: 'Poppins', fontSize: '14px',
                          color: '#000000', opacity: 0.7,
                        }}>
                          · Configuración para mostrar un teléfono<br />
                          remitente personalizado (ANI) con un<br />
                          formato o código de área que es familiar<br />
                          al destinatario para facilitar el contacto.<br />
                          El modo rotativo alterna todos los números<br />
                          ANI configurados. El modo rotativo<br />
                          regionalizado alterna los números ANI/<br />
                          configurados que coinciden con el código de<br />
                          área del destinatario.
                        </Box>
                      )
                      }
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                            padding: "8px 12px",
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#000000",
                            whiteSpace: "pre-line",
                            transform: "translate(-5px, -5px)",
                            borderColor: "#00131F3D",
                            borderStyle: "solid",
                            borderWidth: "1px"
                          }
                        }
                      }}
                      PopperProps={{
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [175, -35]
                            }
                          }
                        ]
                      }}
                    >
                      <img
                        src={infoicon}
                        alt="info"
                        style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                      />
                    </Tooltip>
                  </Box>

                  <Switch
                    checked={aniEnabled}
                    disabled={tipoNumero === 'corto'}
                    onChange={(e) => setAniEnabled(e.target.checked)}
                    sx={{
                      mb: -1,
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8F4D63',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#8F4D63',
                      },
                    }}
                  />
                </Box>

                {/* Segundo bloque: Select, visible solo si el switch está activado */}
                {aniEnabled && (
                  <Box sx={{ mt: 1, position: 'relative', }}>
                    <Select
                      fullWidth
                      value={selectedAni}
                      onChange={(e) => setSelectedAni(e.target.value as string)}
                      displayEmpty
                      renderValue={(selected) => {
                        const opt = aniOptions.find(o => o.value === selected);
                        return (
                          <span style={{ fontFamily: 'Poppins', fontSize: '12px', color: '#786E71' }}>
                            {opt?.label ?? "Seleccionar"}
                          </span>
                        );
                      }}
                      sx={{
                        height: '40px',
                        mt: 1,
                        background: '#FFFFFF',
                        border: '1px solid #9B9295',
                        borderRadius: '8px',

                        '& .MuiSelect-select': {
                          fontFamily: 'Poppins',
                          fontSize: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          height: '100%',
                          paddingLeft: '12px',
                        },

                        '& .MuiSelect-icon': {
                          top: '45%',
                          transform: 'translateY(-50%)',
                          color: '#786E71',
                        },

                        '& fieldset': { border: 'none' },
                      }}
                    >

                      {aniOptions.map((option) => (
                        <MenuItem
                          key={option.value}
                          value={option.value}
                          sx={{
                            fontFamily: 'Poppins',
                            fontSize: '12px',
                            color: '#786E71',
                            '&:hover': { backgroundColor: '#F2EBED' },
                          }}
                        >
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                )}
              </Box>

              {/*Reciclar registros automaticamente box
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: "584px",
                  border: '1px solid #D6CED2',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: recycleEnabled ? '#FFFFFF' : '#FFFFFF',
                  mb: 2,
                  gap: 2,
                }}
              >
                {/* Bloque 1: Texto + tooltip + switch 
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#330F1B',
                      }}
                    >
                      Reciclar registros automáticamente
                    </Typography>
                    <Tooltip
                      placement="right"
                      title={(
                        <Box sx={{
                          fontFamily: 'Poppins', fontSize: '14px',
                          color: '#000000', opacity: 0.7,
                        }}>
                          · Configuración que define<br />
                          cuántas veces se reciclarán<br />
                          automáticamente los registros de<br />
                          la campaña.<br />
                          Pueden ser todos los registros o<br />
                          solo los no contactados,<br />
                          incluyendo los de máquina/<br />
                          buzón.
                        </Box>
                      )
                      }
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                            padding: "8px 12px",
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#000000",
                            whiteSpace: "pre-line",
                            transform: "translate(-5px, -5px)",
                            borderColor: "#00131F3D",
                            borderStyle: "solid",
                            borderWidth: "1px"
                          }
                        }
                      }}
                      PopperProps={{
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [104, -260] //  [horizontal, vertical]
                            }
                          }
                        ]
                      }}
                    >
                      <img
                        src={infoicon}
                        alt="info"
                        style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                      />
                    </Tooltip>
                  </Box>

                  <Switch
                    checked={recycleEnabled}
                    onChange={(e) => setRecycleEnabled(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8F4D63',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#8F4D63',
                      },
                    }}
                  />
                </Box>

                {/* Bloque 2: Visible solo si switch está activado 
                {recycleEnabled && (
                  <Box sx={{ display: 'flex', gap: 6 }}>
                    {/* Box A: Tipo de registros 
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <Typography sx={{ fontSize: '14px', fontFamily: 'Poppins', mb: 1 }}>
                        Tipo de registros
                      </Typography>
                      <RadioGroup
                        value={recycleType}
                        onChange={(e) => setRecycleType(e.target.value)}
                      >
                        <FormControlLabel
                          value="todos"
                          control={
                            <Radio
                              sx={{
                                color: '#574B4F', // color normal del circulito
                                '&.Mui-checked': {
                                  color: '#8F4D63', // color cuando está seleccionado
                                },
                              }}
                            />
                          }
                          label="Todos"
                          sx={{
                            '& .MuiFormControlLabel-label': {
                              fontFamily: 'Poppins',
                              fontSize: '16px',
                              color: recycleType === 'todos' ? '#8F4D63' : '#574B4F', // color texto seleccionado
                            },
                          }}
                        />
                        <FormControlLabel
                          value="rechazados"
                          control={
                            <Radio
                              sx={{
                                color: '#330F1B',
                                '&.Mui-checked': {
                                  color: '#8F4D63',
                                },
                              }}
                            />
                          }
                          label="Rechazados"
                          sx={{
                            '& .MuiFormControlLabel-label': {
                              fontFamily: 'Poppins',
                              fontSize: '16px',
                              color: recycleType === 'rechazados' ? '#8F4D63' : '#574B4F',
                            },
                          }}
                        />
                      </RadioGroup>

                    </Box>

                    {/* Box B: Incluir no contactados
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: "130px" }}>
                      <Typography sx={{ fontSize: '14px', fontFamily: 'Poppins', mb: 1, textAlign: "center" }}>
                        Incluir registros no contactados
                      </Typography>
                      <Checkbox
                        checked={includeUncontacted}
                        onChange={(e) => setIncludeUncontacted(e.target.checked)}
                        sx={{
                          color: '#330F1B', // color del cuadro cuando está desmarcado
                          '&.Mui-checked': {
                            color: '#8F4D63', // color cuando está marcado
                          },
                        }}
                      />

                    </Box>

                    {/* Box C: Número de reciclajes
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '14px', fontFamily: 'Poppins', mb: 1 }}>
                        Número de reciclajes
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                          onClick={() => setRecycleCount((prev) => Math.max(1, prev - 1))}
                        >
                          <RemoveIcon />
                        </IconButton>
                        <TextField
                          value={recycleCount}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!isNaN(val) && val > 0) setRecycleCount(val);
                          }}
                          inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                          sx={{ width: 60, textAlign: 'center', mx: 1 }}
                        />
                        <IconButton
                          onClick={() => setRecycleCount((prev) => prev + 1)}
                        >
                          <AddIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>*/}

              {/*Listas negras box*/}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: "584px",
                  border: '1px solid #D6CED2',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: '#FFFFFF',
                  position: 'relative',
                  mb: 2,
                  gap: 2,
                }}
              >
                {/* Primer Box: Título + tooltip + switch */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#330F1B',
                      }}
                    >
                      Listas Negras
                    </Typography>
                  </Box>

                  <Switch
                    checked={blacklistEnabled}
                    onChange={(e) => handleToggleBlacklistEnabled(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8F4D63',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#8F4D63',
                      },
                    }}
                  />
                </Box>

                {/* Segundo Box: Buscador + tabla */}
                {blacklistEnabled && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* Buscador */}
                    <Box
                      display="flex"
                      alignItems="center"
                      sx={{
                        backgroundColor: "#FFFFFF",
                        border: searchTermBlacklist ? "1px solid #7B354D" : "1px solid #9B9295",
                        borderRadius: "4px",
                        padding: "8px 12px",
                        width: "100%",
                        maxWidth: "360px",
                        height: "40px",
                      }}
                    >
                      <img
                        src={searchTermBlacklist ? Iconseachred : seachicon}
                        alt="Buscar"
                        style={{ marginRight: 8, width: 24 }}
                      />
                      <input
                        type="text"
                        placeholder="Buscar listas negras"
                        value={searchTermBlacklist}
                        onChange={(e) => setSearchTermBlacklist(e.target.value)}
                        style={{
                          border: "none",
                          outline: "none",
                          width: "100%",
                          fontSize: "16px",
                          fontFamily: "Poppins, sans-serif",
                          color: searchTermBlacklist ? "#7B354D" : "#9B9295",
                          backgroundColor: "transparent",
                        }}
                      />
                      {searchTermBlacklist && (
                        <img
                          src={iconclose}
                          alt="Limpiar"
                          style={{ marginLeft: '8px', width: '24px', height: '24px', cursor: 'pointer' }}
                          onClick={() => setSearchTermBlacklist('')}
                        />
                      )}
                    </Box>

                    <Box sx={{ maxHeight: "191px", overflowY: "auto", border: "1px solid #D6CED2", borderRadius: "8px" }}>
                      <Box sx={{ position: "relative", minHeight: "186px" }}>
                        {filteredBlackLists.length === 0 ? (
                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: "translate(-50%, -50%)",
                              fontSize: "14px",
                              color: "#7B354D",
                              fontWeight: 500,
                            }}
                          >
                            No se encontraron resultados.
                          </Typography>
                        ) : (
                          <table style={{
                            width: "100%",
                            fontFamily: 'Poppins',
                            fontSize: "14px",
                            borderCollapse: 'collapse',
                            tableLayout: 'fixed', marginTop: '5px'
                          }}>
                            <thead>
                              <tr>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '45px', borderBottom: "1px solid #E6E4E4" }}>
                                  <Box sx={{ marginBottom: "-2px", marginTop: "-6px" }}>
                                    <Checkbox
                                      checked={allVisibleBlackListsSelected}
                                      indeterminate={!allVisibleBlackListsSelected && someVisibleBlackListsSelected}
                                      onChange={handleSelectAllBlackLists}
                                      sx={{
                                        color: '#574861',
                                        '&.Mui-checked': {
                                          color: '#7B354D'
                                        },
                                        '&.MuiCheckbox-indeterminate': {
                                          color: '#7B354D'
                                        }
                                      }}
                                      checkedIcon={
                                        <Box sx={{ width: '24px', height: '24px' }}>
                                          <img
                                            src={IconCheckBox1}
                                            alt="Seleccionado"
                                            style={{ width: '24px', height: '24px' }}
                                          />
                                        </Box>
                                      }
                                      indeterminateIcon={
                                        <Box sx={{ width: '24px', height: '24px' }}>
                                          <img
                                            src={IconCheckBox2}
                                            alt="Indeterminado"
                                            style={{ width: '24px', height: '24px' }}
                                          />
                                        </Box>
                                      }
                                    />
                                  </Box>
                                </th>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '230px', fontWeight: 500, borderBottom: "1px solid #E6E4E4" }}>Nombre</th>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '200px', fontWeight: 500, borderBottom: "1px solid #E6E4E4" }}>Expiración</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredBlackLists.map((list) => (
                                <tr key={list.id}>

                                  <td style={{ padding: '2px 4px', borderBottom: "1px solid #E6E4E4" }}>
                                    <Checkbox
                                      checked={selectedBlackListIds.includes(list.id)}
                                      onChange={() => handleToggleBlackList(list.id)}
                                      sx={{
                                        color: '#574861',
                                        '&.Mui-checked': { color: '#574861' },
                                      }}
                                      checkedIcon={
                                        <Box sx={{ width: '24px', height: '24px' }}>
                                          <img
                                            src={IconCheckBox1}
                                            alt="Seleccionado"
                                            style={{ width: '24px', height: '24px' }}
                                          />
                                        </Box>
                                      }
                                    />
                                  </td>

                                  <td style={{ padding: '2px 4px', fontWeight: 400, borderBottom: "1px solid #E6E4E4" }}>
                                    {list.name}
                                  </td>

                                  <td style={{ padding: '2px 4px', borderBottom: "1px solid #E6E4E4" }}>
                                    {list.expirationDate || 'NA'}
                                  </td>

                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>

            </Box>
          )}
        </Box>

        {/*Botones Cancelar / Atras / Siguiente */}
        <DialogActions
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            padding: "24px",
            justifyContent: "space-between",
            borderTop: "1px solid #E0E0E0",
            backgroundColor: "#FFF",
          }}
        >
          {/* Botón Cancelar a la izquierda */}
          <Button
            variant="outlined"
            onClick={handleCloseModalCampaña}
            sx={{
              width: "118px",
              height: "36px",
              border: "1px solid #CCCFD2",
              borderRadius: "4px",
              color: "#833A53",
              backgroundColor: "transparent",
              fontFamily: "Poppins",
              fontWeight: "500",
              fontSize: "14px",
              letterSpacing: "1.12px",
              "&:hover": {
                backgroundColor: "#f3e6eb",
                color: "#833A53",
              },
            }}
          >
            Cancelar
          </Button>

          {/* Botones Atrás y Siguiente a la derecha */}
          <Box sx={{ display: "flex", gap: "20px" }}>
            {activeStep > -1 && (
              <Button
                onClick={handleBackCreate}
                sx={{
                  width: "118px",
                  height: "36px",
                  border: "1px solid #CCCFD2",
                  borderRadius: "4px",
                  color: "#833A53",
                  backgroundColor: "transparent",
                  fontFamily: "Poppins",
                  fontWeight: "500",
                  fontSize: "14px",
                  letterSpacing: "1.12px",
                  "&:hover": {
                    backgroundColor: "#f3e6eb",
                  },
                }}
              >
                Atrás
              </Button>
            )}

            <Button
              variant="contained"
              onClick={handleContinue}
              disabled={
                isNextDisabled ||
                (mostrarValidacionCP && !validacionCompleta)
              }
              loading={loading}

              sx={{
                width: "118px",
                height: "36px",
                background: "#833A53",
                border: "1px solid #D4D1D1",
                borderRadius: "4px",
                color: "#FFFFFF",
                fontFamily: "Poppins",
                fontWeight: "500",
                fontSize: "14px",
                letterSpacing: "1.12px",
              }}
            >
              {activeStep === 2 || (activeStep === 0 && !postCargaActiva) ? "Siguiente" : "Siguiente"}

            </Button>
          </Box>
        </DialogActions>


      </Dialog >


      <CustomDateTimePicker
        open={calendarOpen}
        anchorEl={calendarAnchor}
        initialDate={calendarInitialDate ?? undefined}
        label={calendarTarget === 'start' ? 'HORA INICIAL' : 'HORA FINAL'}
        onClose={() => {
          setCalendarOpen(false);
          setCalendarInitialDate(null);
        }}
        placement="top"
        offset={[100, -200]}
        onApply={(selectedDate, hour, minute) => {
          const fullDate = new Date(selectedDate);
          fullDate.setHours(hour);
          fullDate.setMinutes(minute);
          fullDate.setSeconds(0);
          fullDate.setMilliseconds(0);

          if (currentHorarioIndex !== null && calendarTarget) {
            if (openDuplicateModal) {
              setDuplicateHorarios(prev =>
                prev.map((h, i) => {
                  if (i !== currentHorarioIndex) return h;

                  // No permitir que el END sea menor al START
                  if (calendarTarget === "end" && h.start && fullDate < h.start) {
                    return h; // deja el valor como estaba (vacío o anterior)
                  }

                  return { ...h, [calendarTarget]: fullDate };
                })
              );
            } else if (editActiveStep === -1) {
              setEditHorarios(prev =>
                prev.map((h, i) => {
                  if (i !== currentHorarioIndex) return h;

                  if (calendarTarget === "end" && h.start && fullDate < h.start) {
                    return h;
                  }

                  return { ...h, [calendarTarget]: fullDate };
                })
              );
            } else {
              setHorarios(prev =>
                prev.map((h, i) => {
                  if (i !== currentHorarioIndex) return h;

                  if (calendarTarget === "end" && h.start && fullDate < h.start) {
                    return h;
                  }

                  return { ...h, [calendarTarget]: fullDate };
                })
              );
            }
          }

          setCalendarOpen(false);
          setCalendarInitialDate(null);
        }}
      />



      <ModalError
        isOpen={isErrorModalOpen}
        title={TitleErrorModal}
        message={MessageErrorModal}
        buttonText="Cerrar"
        onClose={() => setIsErrorModalOpen(false)}
      />

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => {
          setAnchorEl(null);
          setMenuIndex(null);
        }}
      >
        {menuIndex === -1 ? (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                minWidth: '184px'
              }}
            >
              <Box sx={{ flexGrow: 1 }}>
                <MenuItem
                  onClick={() => {

                    handleOpenEditCampaignModal(selectedCampaign);

                    handleMenuClose();
                  }}
                  disabled={!canCreateDeleteCampaigns || (menuIndex !== null && selectedCampaign?.autoStart)}
                  sx={{
                    opacity: menuIndex !== null && selectedCampaign?.autoStart ? 0.5 : 1,
                    fontFamily: "Poppins",
                    color: "#574B4F",
                    fontSize: "14px",
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    paddingRight: '8px',
                    height: "40px", '&:hover': {
                      backgroundColor: '#F2EBED'
                    }
                  }}
                >
                  <EditIcon sx={{ marginRight: 1, width: 24, height: 24, ml: 0.5 }} />
                  Editar
                </MenuItem>
              </Box>

              {selectedCampaign?.autoStart && (
                <Tooltip
                  title={
                    <Box
                      sx={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                        padding: "8px 12px",
                        fontSize: "14px",
                        fontFamily: "Poppins",
                        color: "#574B4F",
                        whiteSpace: "pre-line",
                        transform: "translate(-1px, -15px)",
                        borderColor: "#00131F3D",
                        borderStyle: "solid",
                        borderWidth: "1px",
                        width: "190px",
                        height: "88px", textAlign: "center"
                      }}
                    >
                      <>
                        • No es posible editar<br />
                        mientras la campaña<br />
                        se encuentre en curso.
                      </>
                    </Box>
                  }
                  placement="bottom-end"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "transparent",
                        padding: 0,

                      },
                    },
                  }}
                  PopperProps={{
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [10, 1] // [horizontal, vertical] — aquí movemos 3px hacia abajo
                        }
                      }
                    ]
                  }}
                >
                  <Box
                    component="img"
                    src={infoicon}
                    alt="info"
                    sx={{
                      width: 24,
                      height: 24,
                      mr: '25px', // mueve ligeramente hacia la izquierda
                      cursor: 'pointer'
                    }}
                  />
                </Tooltip>
              )}
            </Box>

            <MenuItem disabled={!canDuplicateCampaigns} onClick={() => {
              if (menuIndex !== null && menuIndex >= 0) {
                handleOpenDuplicateModal(selectedCampaign!);
              } else if (selectedCampaign) {
                handleOpenDuplicateModal(selectedCampaign);
              }
              handleMenuClose();
            }}
              sx={{
                fontFamily: "Poppins", color: "#574B4F",
                fontSize: "14px",
                fontWeight: 500,
                height: "40px", '&:hover': {
                  backgroundColor: '#F2EBED'
                }
              }}
            >
              <ContentCopyIcon sx={{ width: 24, height: 24, marginRight: 1, ml: 0.5 }} /> Duplicar
            </MenuItem>
            <MenuItem
              disabled={!canCreateDeleteCampaigns}
              onClick={() => {
                setCampaignToDelete(selectedCampaign);
                setOpenDeleteModal(true);
                handleMenuClose();
              }}
              sx={{
                fontFamily: "Poppins", color: "#574B4F", fontSize: "14px", fontWeight: 500, height: "40px",
                ml: "1px", '&:hover': {
                  backgroundColor: '#F2EBED'
                }
              }}
            >
              <ListItemIcon>
                <img src={Thrashicon} alt="Eliminar archivo" style={{ width: 24, height: 24, marginLeft: "3px" }} />
              </ListItemIcon>
              <ListItemText
                primary="Eliminar"
                primaryTypographyProps={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#574B4F", marginTop: "0px"
                }}
              />
            </MenuItem>
          </>
        ) : (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                minWidth: '184px'
              }}
            >
              <Box sx={{ flexGrow: 1 }}>
                <MenuItem
                  onClick={() => {
                    if (!campaigns[menuIndex!]?.autoStart) {
                      //menuIndex corresponde a filteredCampaigns, no a campaigns
                      //handleOpenEditCampaignModal(campaigns[menuIndex!]);
                      handleOpenEditCampaignModal(filteredCampaigns[menuIndex!]);

                    }
                    handleMenuClose();
                  }}
                  disabled={!canCreateDeleteCampaigns || !!editDisabledReason}
                  sx={{
                    opacity: menuIndex !== null && campaigns[menuIndex]?.autoStart ? 0.5 : 1,
                    fontFamily: "Poppins",
                    color: "#574B4F",
                    fontSize: "14px",
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    paddingRight: '8px',
                    height: "40px", '&:hover': {
                      backgroundColor: '#F2EBED'
                    }
                  }}
                >
                  <EditIcon sx={{ marginRight: 1, width: 24, height: 24, ml: 0.5 }} />
                  Editar
                </MenuItem>
              </Box>

              {!!editDisabledReason && (
                <Tooltip
                  title={
                    <Box
                      sx={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "8px",
                        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                        padding: "8px 12px",
                        fontSize: "14px",
                        fontFamily: "Poppins",
                        color: "#574B4F",
                        whiteSpace: "pre-line",
                        transform: "translate(-1px, -15px)",
                        borderColor: "#00131F3D",
                        borderStyle: "solid",
                        borderWidth: "1px",
                        width: "190px",
                        height: "88px", textAlign: "center"
                      }}
                    >
                      <>
                        {editDisabledReason}
                      </>
                    </Box>
                  }
                  placement="bottom-end"
                  componentsProps={{
                    tooltip: {
                      sx: {
                        backgroundColor: "transparent",
                        padding: 0,

                      },
                    },
                  }}
                  PopperProps={{
                    modifiers: [
                      {
                        name: 'offset',
                        options: {
                          offset: [10, 1] // [horizontal, vertical] — aquí movemos 3px hacia abajo
                        }
                      }
                    ]
                  }}
                >
                  <Box
                    component="img"
                    src={infoicon}
                    alt="info"
                    sx={{
                      width: 24,
                      height: 24,
                      mr: '25px', // mueve ligeramente hacia la izquierda
                      cursor: 'pointer'
                    }}
                  />
                </Tooltip>
              )}
            </Box>

            <MenuItem disabled={!canDuplicateCampaigns} onClick={() => {
              if (menuIndex !== null && menuIndex >= 0) {
                handleOpenDuplicateModal(campaigns[menuIndex]);
              } else if (selectedCampaign) {
                handleOpenDuplicateModal(selectedCampaign);
              }
              handleMenuClose();
            }}
              sx={{
                fontFamily: "Poppins", color: "#574B4F",
                fontSize: "14px",
                fontWeight: 500,
                height: "40px", '&:hover': {
                  backgroundColor: '#F2EBED'
                }
              }}
            >
              <ContentCopyIcon sx={{ width: 24, height: 24, marginRight: 1, ml: 0.5 }} /> Duplicar
            </MenuItem>
            <MenuItem
              disabled={!canCreateDeleteCampaigns}
              onClick={() => {
                setCampaignToDelete(filteredCampaigns[menuIndex ?? 0]);
                setOpenDeleteModal(true);
                handleMenuClose();
              }}
              sx={{
                fontFamily: "Poppins", color: "#574B4F", fontSize: "14px", fontWeight: 500, height: "40px",
                ml: "1px", '&:hover': {
                  backgroundColor: '#F2EBED'
                }
              }}
            >
              <ListItemIcon>
                <img src={Thrashicon} alt="Eliminar archivo" style={{ width: 24, height: 24, marginLeft: "3px" }} />
              </ListItemIcon>
              <ListItemText
                primary="Eliminar"
                primaryTypographyProps={{
                  fontFamily: "Poppins",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: "#574B4F", marginTop: "0px"
                }}
              />
            </MenuItem>
          </>
        )}
      </Menu>


      <Dialog
        open={openEditCampaignModal}
        onClose={handleCloseEditModal}
        maxWidth={false} // Le quitamos el límite de ancho
        fullWidth // Forzamos que se respete el ancho del Paper
        PaperProps={{
          sx: {
            width: "810px",
            height: "668px",
            borderRadius: "12px",
            padding: "32px",
            boxSizing: "border-box",
          }
        }}
      >
        <Box
          sx={{
            height: "120px"
          }}
        >
          <DialogTitle
            sx={{
              fontFamily: "Poppins",
              fontWeight: 600,
              fontSize: "20px",
              color: "#574B4F",
              paddingBottom: "0px",
              pl: "9px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              textTransform: "none",
              marginTop: "-25px",
              marginLeft: "-20px"
            }}
          >
            Editar campaña SMS
            <IconButton onClick={() => setOpenEditCampaignModal(false)}
              sx={{
                fontSize: "22px", color: "#574B4F",
                marginLeft: "744px",
                marginTop: "-28px",
                position: "absolute"
              }}>
              <img
                src={IconCloseModal}
                alt="x"
                width="24"
                height="24"
              />
            </IconButton>
          </DialogTitle>

          {/* Línea divisoria */}
          <Divider sx={{ width: 'calc(100% + 64px)', marginLeft: '-32px', mt: 1.5, mb: 1.5 }} />

          {/*Stepper */}
          <Box sx={{ padding: "0 0px", }}>

            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", width: "100%" }}>
              {["Nombre y horarios", "Registros", "Mensaje", "Configuraciones"].map((label, index) => {
                const isActive = index === editActiveStep + 1;
                const isCompleted = index < editActiveStep + 1;
                const isLast = index === 3;
                const handleStepClick = (stepIndex) => {
                  setEditActiveStep(stepIndex - 1);
                };

                return (
                  <React.Fragment key={label}>
                    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: "90px" }}>
                      <Box
                        onClick={() => {
                          if (index !== 1) {
                            handleStepClick(index);
                          }
                        }}
                        sx={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "50%",
                          border: `2px solid ${isActive || isCompleted ? "#8F4D63" : "#574B4F66"}`,
                          backgroundColor: isActive ? "#8F4D63" : isCompleted ? "#8F4D63" : "#FFFFFF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center", marginTop: "0px",
                          cursor: index !== 1 ? "pointer" : "default"
                        }}
                      >
                        {isActive ? (
                          <img
                            src={IconCheckedCircle3}
                            alt="Paso activo"
                            style={{
                              width: '28px',
                              height: '28px'
                            }}
                          />
                        ) : isCompleted ? (
                          <img
                            src={IconCheckedCircle2}
                            alt="Paso completado"
                            style={{
                              width: '28px',
                              height: '28px',
                            }}
                          />
                        ) : null}
                      </Box>

                      <Typography
                        sx={{
                          position: "absolute",
                          marginTop: "30px",
                          fontSize: "12px",
                          fontFamily: "Poppins",
                          color: isActive ? "#8F4D63" : "#9B9295",
                          textAlign: "center",
                          fontWeight: 500,
                          whiteSpace: "normal",
                          overflowWrap: "break-word",
                          maxWidth: "110px",
                        }}
                      >
                        {label}
                      </Typography>
                    </Box>

                    {!isLast && (
                      <Box
                        sx={{
                          width: "70px",
                          height: "2px",
                          mx: "20px",
                        }}
                      />
                    )}

                  </React.Fragment>
                );
              })}
            </Box>
            <Box>
              <Divider
                sx={{
                  width: '174px', position: "absolute", border: '1.5px solid',
                  mt: "-39px", ml: "86px", borderColor: editActiveStep === -1 ? "#574B4F66" : "#8F4E63"
                }}
              />
              <Divider
                sx={{
                  width: '174px', position: "absolute", border: '1.5px solid',
                  mt: "-39px", ml: "286px", borderColor: editActiveStep > 0 ? "#8F4E63" : "#574B4F66"
                }}
              />
              <Box>
                <Divider
                  sx={{
                    width: '174px', position: "absolute", borderBottom: "2px dashed",
                    mt: "-39px", ml: "486px", borderColor: editActiveStep === 2 ? "#8F4E63" : "#574B4F66"
                  }}
                />
                <Typography sx={{
                  position: "absolute",
                  marginTop: "-58px", marginLeft: "550px",
                  fontSize: "12px",
                  fontFamily: "Poppins",
                  color: editActiveStep === 2 ? "#8F4D63B3" : "#574B4F66",
                  textAlign: "center",
                  fontWeight: 500,
                  whiteSpace: "normal",
                  overflowWrap: "break-word",
                  maxWidth: "110px",
                }}>
                  Opcional
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Línea divisoria */}
        <Divider
          sx={{
            position: "absolute",
            marginY: "116px",
            left: "0px",
            backgroundColor: "#9F94A5",
            height: "1px",
            width: "100%",
            opacity: 0.3
          }}
        />
        <Box
          sx={{
            overflowY: 'auto', display: "flex", flexDirection: "column", marginTop: "0px", paddingBottom: 10,
          }}
        >
          {/*Editar campañas - Paso 1*/}
          {editActiveStep === -1 && (
            <Box sx={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: 4, maxHeight: "318px", ml: "25px" }}>

              {/* Box 1: Ingrese un nombre */}

              <Box
                sx={{
                  width: "340px",
                  height: "88px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between", mt: 0.5
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "18px",
                    color: "#330F1B",
                    mb: 1.5, mt: -2
                  }}
                >
                  Ingrese un nombre
                  <span style={{ color: "#D01247" }}>*</span>
                </Typography>
                <TextField
                  variant="outlined"
                  placeholder="Nombre"
                  value={editCampaignName}
                  onChange={(e) => setEditCampaignName(e.target.value)}
                  helperText={
                    editCampaignName
                      ? editCampaignName.length > 40
                        ? "Máximo 40 caracteres"
                        : !/^[a-zA-Z0-9ñÑ ]+$/.test(editCampaignName)
                          ? "Formato inválido"
                          : ""
                      : ""
                  }
                  error={
                    !!editCampaignName &&
                    (editCampaignName.length > 40 || !/^[a-zA-Z0-9ñÑ ]+$/.test(editCampaignName))
                  }
                  FormHelperTextProps={{
                    sx: {
                      fontFamily: 'Poppins, sans-serif',
                    },
                  }}
                  InputProps={{
                    endAdornment:
                      <Tooltip
                        title={
                          <Box
                            sx={{
                              backgroundColor: "#FFFFFF",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                              padding: "8px 12px",
                              fontSize: "14px",
                              fontFamily: "Poppins",
                              color: "#574B4F",
                              whiteSpace: "pre-line",
                              transform: "translate(-1px, -15px)",
                              borderColor: "#00131F3D",
                              borderStyle: "solid",
                              borderWidth: "1px"
                            }}
                          >
                            <>
                              • Solo caracteres alfabéticos<br />
                              • Longitud máxima de 40<br />
                              caracteres
                            </>
                          </Box>
                        }
                        placement="bottom-end"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "transparent",
                              padding: 0
                            }
                          }
                        }}
                      >
                        <InputAdornment position="end">
                          <img
                            src={isEditNameInvalid ? infoiconerror : infoicon}
                            alt="info-icon"
                            style={{ width: 24, height: 24 }}
                          />
                        </InputAdornment>
                      </Tooltip>


                  }}
                  sx={{
                    width: "340px",
                    height: "54px",
                    fontFamily: "Poppins",
                    "& .MuiInputBase-input": {
                      fontFamily: "Poppins",
                      height: "54px",
                      boxSizing: "border-box",
                    }
                  }}
                />
              </Box>

              {/* Box 2: Horarios */}
              {/* Renderiza todos los horarios */}
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontSize: "18px",
                  color: "#574B4F", marginBottom: "-10px", marginTop: "-15px"
                }}
              >
                Ingresar de 1 a 5 horarios
                <span style={{ color: "#D01247" }}>*</span>
              </Typography>
              {editHorarios.map((horario, index) => (

                <React.Fragment key={index}>

                  {/* {index > 0 && (
                    <Box sx={{ width: "100%", height: "62px", backgroundColor: "#FFFFFF", mt: 0 }}>
                      <Typography sx={{ fontFamily: "Poppins", fontSize: "18px", color: "#574B4F", mb: "4px" }}>
                        Modo de operación
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <FormControlLabel
                          control={<Radio checked={horario.operationMode === 1} onChange={() => {
                            const nuevos = [...editHorarios];
                            nuevos[index].operationMode = 1;
                            setEditHorarios(nuevos);
                          }} value="reanudar"
                            sx={{
                              color: "#8F4D63",
                              '&.Mui-checked': { color: "#8F4D63" }
                            }}
                          />}
                          label={<Typography sx={{ fontFamily: "Poppins", fontSize: "16px", color: "#8F4D63" }}>Reanudar</Typography>}
                        />
                        <FormControlLabel
                          control={<Radio checked={horario.operationMode === 2} onChange={() => {
                            const nuevos = [...editHorarios];
                            nuevos[index].operationMode = 2;
                            setEditHorarios(nuevos);
                          }} value="reciclar" sx={{
                            color: "#9B9295",
                            '&.Mui-checked': { color: "#9B9295" }
                          }} />}
                          label={<Typography sx={{ fontFamily: "Poppins", fontSize: "16px", color: "#9B9295" }}>Reciclar</Typography>}
                        />
                      </Box>
                    </Box>
                  )} */}
                  <Box
                    key={index}
                    sx={{
                      width: "672px",
                      backgroundColor: "#F2EBEDCC",
                      borderRadius: "8px",
                      padding: "16px",
                      marginTop: "-5px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px"
                    }}
                  >
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography
                        sx={{
                          fontFamily: "Poppins",
                          fontSize: "16px",
                          fontWeight: 500,
                          color: "#574B4F",
                        }}
                      >
                        {horario.titulo}
                      </Typography>

                    </Box>

                    <Box sx={{ display: "flex", gap: 2 }}>
                      <TextField
                        key={`start-edit-${index}`}
                        variant="outlined"
                        placeholder="Inicia"
                        value={
                          horario.start
                            ? horario.start.toLocaleString('es-MX', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                            : ''
                        }
                        disabled={isEditNameInvalid}
                        sx={{
                          width: "262px", height: "56px", backgroundColor: "#FFFFFF", '& .MuiInputBase-input': {
                            fontFamily: 'Poppins', fontSize: '16px', color: index === 0 ? "#9B9295" : "#574B4F",
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => {
                                  setCalendarAnchor(e.currentTarget);
                                  setCalendarOpen(true);
                                  setCalendarTarget("start");
                                  setCurrentHorarioIndex(index);
                                  setCalendarInitialDate(horario.start ?? null);
                                }}
                                size="small"
                                disabled={index === 0 || isEditNameInvalid}
                                sx={{ padding: 0 }}
                              >
                                <CalendarTodayIcon sx={{ width: "15px", height: "15px", color: index === 0 ? "#9B9295" : "#8F4D63" }} />
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                      />
                      <TextField
                        key={`end-edit-${index}`}
                        variant="outlined"
                        placeholder="Termina"
                        value={
                          horario.end
                            ? horario.end.toLocaleString('es-MX', {
                              day: '2-digit',
                              month: '2-digit',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                            : ''
                        }
                        disabled={isEditNameInvalid}
                        sx={{
                          width: "262px", height: "56px", backgroundColor: "#FFFFFF", '& .MuiInputBase-input': {
                            fontFamily: 'Poppins', fontSize: '16px', color: index === 0 ? "#9B9295" : "#574B4F",
                          },
                        }}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => {
                                  setCalendarAnchor(e.currentTarget);
                                  setCalendarOpen(true);
                                  setCalendarTarget("end");
                                  setCurrentHorarioIndex(index);
                                  setCalendarInitialDate(horario.end ?? null);
                                }}
                                size="small"
                                disabled={index === 0 || isEditNameInvalid}
                                sx={{ padding: 0 }}
                              >
                                <CalendarTodayIcon sx={{ width: "15px", height: "15px", color: index === 0 ? "#9B9295" : "#8F4D63" }} />
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                      />

                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        {index > 0 && index < 5 && (
                          <Box sx={{ marginTop: '0px', marginLeft: '0px', }}>
                            <Tooltip title="Eliminar" arrow placement="top"
                              componentsProps={{
                                tooltip: {
                                  sx: {
                                    backgroundColor: "rgba(0, 0, 0, 0.8)",
                                    color: "#CCC3C3",
                                    fontFamily: "Poppins, sans-serif",
                                    fontSize: "12px",
                                    padding: "6px 8px",
                                    borderRadius: "8px",
                                    boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                                  }
                                },
                                arrow: {
                                  sx: {
                                    color: "rgba(0, 0, 0, 0.8)"
                                  }
                                }
                              }}
                              PopperProps={{
                                modifiers: [
                                  {
                                    name: 'offset',
                                    options: {
                                      offset: [-0, -10]
                                    }
                                  }
                                ]
                              }}
                            >
                              <IconButton onClick={() => handleEliminarHorarioEditar(index)} >
                                <Box
                                  component="img"
                                  src={IconTrash}
                                  alt="Eliminar"
                                  sx={{ width: 24, height: 24, cursor: "pointer", opacity: 0.6 }}
                                />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        )}

                        {index === editHorarios.length - 1 && editHorarios.length < 5 && (
                          <Box sx={{ marginTop: '0px', marginLeft: '0px' }}>
                            <Tooltip title="Agregar horarios" arrow placement="top"
                              componentsProps={{
                                tooltip: {
                                  sx: {
                                    backgroundColor: "rgba(0, 0, 0, 0.8)",
                                    color: "#CCC3C3",
                                    fontFamily: "Poppins, sans-serif",
                                    fontSize: "12px",
                                    padding: "6px 8px",
                                    borderRadius: "8px",
                                  }
                                },
                                arrow: {
                                  sx: {
                                    color: "rgba(0, 0, 0, 0.8)"
                                  }
                                }
                              }}
                            >

                              <IconButton onClick={handleAgregarHorarioEditar}>
                                <Box
                                  component="img"
                                  src={IconCirclePlus}
                                  alt="Agregar Horario"
                                  sx={{ width: "24px", height: "24px", cursor: "pointer", position: "absolute" }}
                                />
                              </IconButton>

                            </Tooltip>
                          </Box>
                        )}
                      </Box>

                    </Box>

                  </Box>
                  {/* Checkbox Iniciar campaña automáticamente */}

                </React.Fragment>
              ))}

            </Box>
          )}
          {/*Editar campañas - Paso 2*/}
          {editActiveStep === 0 && (
            // 🟰 CONTENIDO de "Registros" nuevo (el que quieres mostrar)
            <Box sx={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: 2, maxHeight: "420px", overflowY: "auto" }}>

              <Typography sx={{ fontFamily: 'Poppins', fontSize: '18px', color: '#330F1B', mt: -1 }}>
                Cargue un archivo desde su biblioteca.
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 4,
                  width: '100%',
                  marginTop: '16px',
                }}
              >
                {/* Parte izquierda: DropZone y Seleccionar hoja */}
                <Box sx={{ width: "320px", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <DropZone onDrop={(file) => {
                    setUploadedFile(file);
                    handleManageFile(file);
                  }} error={fileError} />

                  {uploadedFile && !postCargaActiva && (
                    <FormControl fullWidth sx={{ marginTop: "16px" }}>
                      <Typography sx={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: '15px', mb: 1 }}>
                        Seleccionar hoja
                      </Typography>
                      <Select
                        value={selectedSheet}
                        onChange={handleSheetChange}
                        displayEmpty
                        sx={{
                          borderRadius: "8px",
                          backgroundColor: "#FFFFFF",
                          fontFamily: "Poppins",
                          fontSize: "14px"
                        }}
                      >
                        {sheetNames.map((name, idx) => (
                          <MenuItem key={idx} value={name}>{name}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                </Box>

                {!postCargaActiva && uploadedFile && (
                  <Box sx={{ width: 380, border: '1px solid #E0E0E0', borderRadius: '12px', padding: '20px', marginTop: '24px', fontFamily: 'Poppins' }}>
                    <Typography sx={{ fontWeight: 600, fontSize: '18px', marginBottom: '12px', color: '#330F1B' }}>Seleccionar datos y orden</Typography>
                    <Tabs
                      value={selectedTab}
                      onChange={(_, newValue) => setSelectedTab(newValue)}
                      indicatorColor="secondary"
                      textColor="inherit"
                      sx={{ borderBottom: '1px solid #D9B4C3', marginBottom: '16px', '.MuiTab-root': { fontFamily: 'Poppins', fontWeight: 500, fontSize: '14px', textTransform: 'none', color: '#7B354D', paddingBottom: '6px', minWidth: '100px' } }}
                    >
                      <Tab label="Teléfonos" value="telefonos" />
                      <Tab label="Variables" value="variables" />
                    </Tabs>

                    <DragDropContext onDragEnd={handleDragEnd}>
                      <Droppable droppableId="columns-droppable">
                        {(provided) => (
                          <Box ref={provided.innerRef} {...provided.droppableProps} sx={{ maxHeight: '160px', overflowY: 'auto' }}>
                            {currentSelected.map((col, index) => {
                              const isDisabled = selectedTab === 'telefonos' ? selectedVariables.includes(col) : selectedTelefonos.includes(col);
                              const toggleValue = () => {
                                const updater = selectedTab === 'telefonos' ? setSelectedTelefonos : setSelectedVariables;
                                updater(currentSelected.filter(c => c !== col));
                              };
                              return (
                                <Draggable key={col} draggableId={col} index={index}>
                                  {(provided) => (
                                    <Box
                                      ref={provided.innerRef}
                                      {...provided.draggableProps}
                                      {...provided.dragHandleProps}
                                      sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #D9B4C3', borderRadius: '8px', padding: '6px 12px', marginBottom: '10px', backgroundColor: '#F2EBED', width: '100%', cursor: 'grab' }}
                                    >
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Checkbox checked onChange={toggleValue} sx={{ '&.Mui-checked': { color: '#7B354D' } }} />
                                        <Typography sx={{ fontFamily: 'Poppins', fontSize: '14px' }}>{col}</Typography>
                                      </Box>
                                      <DragIndicatorIcon sx={{ fontSize: '18px', color: '#9B9295', cursor: 'grab' }} />
                                    </Box>
                                  )}
                                </Draggable>
                              );
                            })}
                            {provided.placeholder}

                            {columnsToRender
                              .filter(col => !currentSelected.includes(col))
                              .map((col) => {
                                const isDisabled = selectedTab === 'telefonos'
                                  ? selectedVariables.includes(col)
                                  : selectedTelefonos.includes(col);

                                const toggleValue = () => {
                                  const updater = selectedTab === 'telefonos' ? setSelectedTelefonos : setSelectedVariables;
                                  updater([...currentSelected, col]);
                                };

                                return (
                                  <Box
                                    key={col}
                                    sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid #D9B4C3', borderRadius: '8px', padding: '6px 12px', marginBottom: '10px', backgroundColor: '#FFF', width: '100%', opacity: isDisabled ? 0.5 : 1 }}
                                  >
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                      <Checkbox checked={false} onChange={toggleValue} disabled={isDisabled} sx={{ '&.Mui-checked': { color: '#7B354D' } }} />
                                      <Typography sx={{ fontFamily: 'Poppins', fontSize: '14px' }}>{col}</Typography>
                                    </Box>
                                    <DragIndicatorIcon sx={{ fontSize: '18px', color: '#D9D9D9' }} />
                                  </Box>
                                );
                              })}
                          </Box>
                        )}
                      </Droppable>
                    </DragDropContext>
                  </Box>
                )}

                {postCargaActiva && estadisticasCarga && (
                  <Box
                    sx={{
                      border: "1px solid #D9B4C3",
                      borderRadius: "8px",
                      padding: "16px 24px",
                      marginLeft: "32px",
                      width: "280px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center"
                    }}
                  >
                    <Typography sx={{ fontWeight: 600, fontSize: "16px", mb: 2, fontFamily: "Poppins" }}>
                      Resumen de carga
                    </Typography>

                    {/* Registros */}
                    <Box sx={{ display: "flex", justifyContent: "space-between", fontFamily: "Poppins", mb: 1 }}>
                      <Typography>Registros</Typography>
                      <Typography>{porcentajeRegistrosCargados}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={porcentajeRegistrosCargados}
                      sx={{
                        height: 8,
                        borderRadius: 5,
                        backgroundColor: "#E2E2E2",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: "#8F4D63",
                        },
                        mb: 1,
                      }}
                    />
                    <Box sx={{ display: "flex", justifyContent: "space-between", fontFamily: "Poppins", mb: 2 }}>
                      <Typography>Cargados: {estadisticasCarga.registrosCargados}</Typography>
                      <Typography>No cargados: {estadisticasCarga.registrosFallidos}</Typography>
                    </Box>

                    {/* Teléfonos */}
                    <Box sx={{ display: "flex", justifyContent: "space-between", fontFamily: "Poppins", mb: 1 }}>
                      <Typography>Teléfonos</Typography>
                      <Typography>{porcentajeTelefonosCargados}%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={porcentajeTelefonosCargados}
                      sx={{
                        height: 8,
                        borderRadius: 5,
                        backgroundColor: "#E2E2E2",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: "#8F4D63",
                        },
                        mb: 1,
                      }}
                    />
                    <Box sx={{ display: "flex", justifyContent: "space-between", fontFamily: "Poppins" }}>
                      <Typography>Cargados: {estadisticasCarga.telefonosCargados}</Typography>
                      <Typography>No cargados: {estadisticasCarga.telefonosFallidos}</Typography>
                    </Box>
                  </Box>
                )}

              </Box>

            </Box>
          )}

          {editActiveStep === 1 && (
            <Box
              sx={{ maxHeight: "342px", ml: "0px" }}
            >
              <Box
                sx={{
                  width: "100%",
                  background: "#F3F1F2",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  px: 2,
                  py: 1.5,
                  mb: 2,
                }}
              >
                <InfoOutlinedIcon
                  sx={{
                    color: "#8F4D63",
                    width: 18,
                    height: 18,
                    mt: "2px",
                  }}
                />

                <Box>
                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#574B4F",
                      lineHeight: "18px",
                    }}
                  >
                    Sólo consulta: Este mensaje no puede editarse en este paso.
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: "Poppins",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#574B4F",
                      lineHeight: "18px",
                      mt: 0.5,
                    }}
                  >
                    Tipo de mensaje: Plantilla
                  </Typography>
                </Box>
              </Box>
              <DynamicCampaignEditText
                value={EditMensaje}
                onChange={setEditMensaje}
              />

              {/* <FormControlLabel
                label=""
                control={
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px", ml: 2
                    }}
                  >
                    <Checkbox
                      checked={editGuardarComoPlantilla}
                      onChange={(e) => setEditGuardarComoPlantilla(e.target.checked)}
                      icon={
                        <Box
                          sx={{
                            width: "20px",
                            height: "20px",
                            borderRadius: "4px",
                            border: "2px solid #8F4D63",
                          }}
                        />
                      }
                      checkedIcon={
                        <Box
                          sx={{
                            width: "20px",
                            height: "20px",
                            borderRadius: "4px",
                            backgroundColor: "#8F4D63",
                            border: "2px solid #8F4D63",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Box
                            component="span"
                            sx={{
                              color: "#FFFFFF",
                              fontSize: "13px",
                              fontWeight: "bold",
                              lineHeight: "1",
                              fontFamily: "Poppins, sans-serif",
                            }}
                          >
                            ✓
                          </Box>
                        </Box>
                      }
                      sx={{
                        color: "#8F4D63",
                        "&.Mui-checked": { color: "#8F4D63" },
                        alignSelf: "flex-start",
                        padding: 0,
                      }}
                    />
                    <Typography
                      sx={{
                        fontFamily: "Poppins",
                        fontSize: "16px",
                        color: "#8F4D63",
                        whiteSpace: "nowrap",
                      }}
                    >
                      Guardar como plantilla
                    </Typography>
                  </Box>
                }
                sx={{ mt: 1.5, mb: 1 }}
              />

              <Typography sx={{ fontFamily: 'Poppins', fontSize: '18px', color: "#330F1B", fontWeight: 500, mb: 1 }}>
                Nombre
              </Typography>
              <TextField
                value={editTemplateName}
                onChange={(e) => setEditTemplateName(e.target.value)}
                fullWidth
                sx={{
                  width: "340px", height: "54",
                  backgroundColor: '#FFFFFF',
                  borderRadius: '8px',
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '8px',
                    fontFamily: 'Poppins'
                  }
                }}
                InputProps={{
                  endAdornment: (
                    <Tooltip
                      title={
                        <Box
                          sx={{
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                            padding: "8px 12px",
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#574B4F",
                            whiteSpace: "pre-line",
                            transform: "translate(-1px, -15px)",
                            borderColor: "#00131F3D",
                            borderStyle: "solid",
                            borderWidth: "1px"
                          }}
                        >
                          <>
                            • Solo caracteres alfabéticos<br />
                            • Longitud máxima de 40<br />
                            caracteres
                          </>
                        </Box>
                      }
                      placement="bottom-end"
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: "transparent",
                            padding: 0
                          }
                        }
                      }}
                    >
                      <InputAdornment position="end">
                        <img
                          src={isEditNameInvalid ? infoiconerror : infoicon}
                          alt="info-icon"
                          style={{ width: 24, height: 24 }}
                        />
                      </InputAdornment>
                    </Tooltip>
                  )
                }}
              /> */}

            </Box>
          )}

          {editActiveStep === 2 && (
            <Box sx={{
              mt: 2.5, display: 'flex', flexDirection: 'column', ml: 7,
              maxHeight: "620px", width: "680px", overflowY: 'auto'
            }}>
              <Typography sx={{ fontFamily: 'Poppins', fontSize: '18px', fontWeight: 500, mb: 2 }}>
                Configuraciones avanzadass
              </Typography>
              <RadioGroup
                row
                value={editIsLongNumber ? 'largo' : 'corto'}
                onChange={(e) => {
                  const value = e.target.value as 'corto' | 'largo';
                  setEditIsLongNumber(value === 'largo');
                }}
                sx={{ mb: 1 }}
              >
                <FormControlLabel
                  value="corto"
                  control={
                    <Radio
                      sx={{
                        color: '#330F1B',
                        '&.Mui-checked': {
                          color: '#8F4D63',
                        },
                      }}
                    />
                  }
                  label="Número corto"
                  sx={{
                    mr: 4,
                    '& .MuiFormControlLabel-label': {
                      fontFamily: 'Poppins',
                      color: !editIsLongNumber ? '#8F4D63' : '#330F1B',
                    },
                  }}
                />
                <FormControlLabel
                  value="largo"
                  control={
                    <Radio
                      sx={{
                        color: '#330F1B',
                        '&.Mui-checked': {
                          color: '#8F4D63',
                        },
                      }}
                    />
                  }
                  label="Número largo"
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      fontFamily: 'Poppins',
                      color: editIsLongNumber ? '#8F4D63' : '#330F1B',
                    },
                  }}
                />
              </RadioGroup>


              {/* Flash Message */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center', width: "584px", height: "57px",
                  border: '1px solid #E6E4E4',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  opacity: editIsLongNumber ? 0.5 : 1,
                  backgroundColor: editFlash ? '#FFFFFF' : '#FFFFFF',
                  mb: 2,
                }}
              >
                <Box sx={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
                  <Typography
                    sx={{
                      fontFamily: 'Poppins',
                      fontSize: '16px',
                      fontWeight: 500,
                      color: '#330F1B',
                    }}
                  >
                    Mensaje flash
                  </Typography>
                  {/* <Tooltip
                    placement="right"
                    title={(
                      <Box sx={{
                        fontFamily: 'Poppins', fontSize: '14px',
                        color: '#000000', opacity: 0.7,
                      }}>
                        · Configuración que define<br />
                        cuántas veces se reciclarán<br />
                        automáticamente los registros de<br />
                        la campaña.<br />
                        Pueden ser todos los registros o<br />
                        solo los no contactados,<br />
                        incluyendo los de máquina/<br />
                        buzón.
                      </Box>
                    )
                    }
                    componentsProps={{
                      tooltip: {
                        sx: {
                          backgroundColor: "#FFFFFF",
                          borderRadius: "8px",
                          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                          padding: "8px 12px",
                          fontSize: "14px",
                          fontFamily: "Poppins",
                          color: "#000000",
                          whiteSpace: "pre-line",
                          transform: "translate(-5px, -5px)",
                          borderColor: "#00131F3D",
                          borderStyle: "solid",
                          borderWidth: "1px"
                        }
                      }
                    }}
                    PopperProps={{
                      modifiers: [
                        {
                          name: 'offset',
                          options: {
                            offset: [104, -260] //  [horizontal, vertical]
                          }
                        }
                      ]
                    }}
                  >
                    <img
                      src={infoicon}
                      alt="info"
                      style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                    />
                  </Tooltip> */}
                </Box>
                <Switch
                  checked={editFlash}
                  disabled={editIsLongNumber}
                  onChange={(e) => setEditFlash(e.target.checked)}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#8F4D63',
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#8F4D63',
                    },
                  }}
                />
              </Box>
              {/* ANI */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: "584px",
                  minHeight: "57px",
                  border: '1px solid #E6E4E4',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: editCustomAni ? '#FFFFFF' : '#FFFFFF',
                  opacity: !editIsLongNumber ? 0.5 : 1,
                  mb: 2,
                  gap: 1,
                }}
              >
                {/* Primer bloque: texto + tooltip + switch */}

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#330F1B',
                      }}
                    >
                      Personalizar ANI
                    </Typography>
                    <Tooltip
                      placement="right"
                      title={(
                        <Box sx={{
                          fontFamily: 'Poppins', fontSize: '14px',
                          color: '#000000', opacity: 0.7,
                        }}>
                          · Configuración para mostrar un teléfono<br />
                          remitente personalizado (ANI) con un<br />
                          formato o código de área que es familiar<br />
                          al destinatario para facilitar el contacto.<br />
                          El modo rotativo alterna todos los números<br />
                          ANI configurados. El modo rotativo<br />
                          regionalizado alterna los números ANI/<br />
                          configurados que coinciden con el código de<br />
                          área del destinatario.
                        </Box>
                      )
                      }
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                            padding: "8px 12px",
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#000000",
                            whiteSpace: "pre-line",
                            transform: "translate(-5px, -5px)",
                            borderColor: "#00131F3D",
                            borderStyle: "solid",
                            borderWidth: "1px"
                          }
                        }
                      }}
                      PopperProps={{
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [175, -35]
                            }
                          }
                        ]
                      }}
                    >
                      <img
                        src={infoicon}
                        alt="info"
                        style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                      />
                    </Tooltip>
                  </Box>

                  <Switch
                    checked={editCustomAni}
                    disabled={!editIsLongNumber}
                    onChange={(e) => setEditCustomAni(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8F4D63',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#8F4D63',
                      },
                    }}
                  />
                </Box>

                {/* Segundo bloque: Select, visible solo si el switch está activado */}
                {editCustomAni && (
                  <Box sx={{ mt: 1 }}>
                    <Select
                      fullWidth
                      value={selectedAni}
                      onChange={(e) => setSelectedAni(e.target.value as string)}
                      disabled={aniEnabled}
                      displayEmpty
                      renderValue={(selected) => {
                        const opt = aniOptions.find(o => o.value === selected);
                        return (
                          <span style={{ fontFamily: 'Poppins', fontSize: '12px', color: '#786E71' }}>
                            {opt?.label ?? "Seleccionar"}
                          </span>
                        );
                      }}
                      sx={{
                        backgroundColor: '#FFFFFF',
                        fontFamily: 'Poppins',
                        borderRadius: '8px',
                        height: '40px',
                        width: '200px',
                        border: '1px solid #9B9295',
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: '#D6CED2' },
                        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#D6CED2' },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#D6CED2',
                          borderWidth: '1px',
                        },
                      }}
                    >
                      {aniOptions.map((option) => (
                        <MenuItem
                          key={option.value}
                          value={option.value}
                          sx={{
                            fontFamily: 'Poppins',
                            fontSize: '12px',
                            color: '#786E71',
                            '&:hover': { backgroundColor: '#F2EBED' },
                          }}
                        >
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                )}
              </Box>

              {/* Reciclar */}
              {/* <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: "584px",
                  border: '1px solid #D6CED2',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: recycleEnabled ? '#FFFFFF' : '#FFFFFF',
                  mb: 2,
                  gap: 2,
                }}
              >
                
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#330F1B',
                      }}
                    >
                      Reciclar registros automáticamente
                    </Typography>
                    <Tooltip
                      placement="right"
                      title={(
                        <Box sx={{
                          fontFamily: 'Poppins', fontSize: '14px',
                          color: '#000000', opacity: 0.7,
                        }}>
                          · Configuración que define<br />
                          cuántas veces se reciclarán<br />
                          automáticamente los registros de<br />
                          la campaña.<br />
                          Pueden ser todos los registros o<br />
                          solo los no contactados,<br />
                          incluyendo los de máquina/<br />
                          buzón.
                        </Box>
                      )
                      }
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                            padding: "8px 12px",
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#000000",
                            whiteSpace: "pre-line",
                            transform: "translate(-5px, -5px)",
                            borderColor: "#00131F3D",
                            borderStyle: "solid",
                            borderWidth: "1px"
                          }
                        }
                      }}
                      PopperProps={{
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [104, -260] 
                            }
                          }
                        ]
                      }}
                    >
                      <img
                        src={infoicon}
                        alt="info"
                        style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                      />
                    </Tooltip>
                  </Box>

                  <Switch
                    checked={recycleEnabled}
                    onChange={(e) => setRecycleEnabled(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8F4D63',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#8F4D63',
                      },
                    }}
                  />
                </Box>

                
                {recycleEnabled && (
                  <Box sx={{ display: 'flex', gap: 6 }}>
                   
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <Typography sx={{ fontSize: '14px', fontFamily: 'Poppins', mb: 1 }}>
                        Tipo de registros
                      </Typography>
                      <RadioGroup
                        value={recycleType}
                        onChange={(e) => setRecycleType(e.target.value)}
                      >
                        <FormControlLabel
                          value="todos"
                          control={
                            <Radio
                              sx={{
                                color: '#574B4F', 
                                '&.Mui-checked': {
                                  color: '#8F4D63', 
                                },
                              }}
                            />
                          }
                          label="Todos"
                          sx={{
                            '& .MuiFormControlLabel-label': {
                              fontFamily: 'Poppins',
                              fontSize: '16px',
                              color: recycleType === 'todos' ? '#8F4D63' : '#574B4F', // color texto seleccionado
                            },
                          }}
                        />
                        <FormControlLabel
                          value="rechazados"
                          control={
                            <Radio
                              sx={{
                                color: '#330F1B',
                                '&.Mui-checked': {
                                  color: '#8F4D63',
                                },
                              }}
                            />
                          }
                          label="Rechazados"
                          sx={{
                            '& .MuiFormControlLabel-label': {
                              fontFamily: 'Poppins',
                              fontSize: '16px',
                              color: recycleType === 'rechazados' ? '#8F4D63' : '#574B4F',
                            },
                          }}
                        />
                      </RadioGroup>

                    </Box>

                    
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: "130px" }}>
                      <Typography sx={{ fontSize: '14px', fontFamily: 'Poppins', mb: 1, textAlign: "center" }}>
                        Incluir registros no contactados
                      </Typography>
                      <Checkbox
                        checked={includeUncontacted}
                        onChange={(e) => setIncludeUncontacted(e.target.checked)}
                        sx={{
                          color: '#330F1B', // color del cuadro cuando está desmarcado
                          '&.Mui-checked': {
                            color: '#8F4D63', // color cuando está marcado
                          },
                        }}
                      />

                    </Box>

                   
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <Typography sx={{ fontSize: '14px', fontFamily: 'Poppins', mb: 1 }}>
                        Número de reciclajes
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                          onClick={() => setRecycleCount((prev) => Math.max(1, prev - 1))}
                        >
                          <RemoveIcon />
                        </IconButton>
                        <TextField
                          value={recycleCount}
                          onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!isNaN(val) && val > 0) setRecycleCount(val);
                          }}
                          inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                          sx={{ width: 60, textAlign: 'center', mx: 1 }}
                        />
                        <IconButton
                          onClick={() => setRecycleCount((prev) => prev + 1)}
                        >
                          <AddIcon />
                        </IconButton>
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box> */}

              {/* Listas negras */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: "584px",
                  border: '1px solid #D6CED2',
                  borderRadius: '6px',
                  padding: '12px 16px',
                  backgroundColor: '#FFFFFF',
                  mb: 2,
                  gap: 2,
                }}
              >
                {/* Primer Box: Título + tooltip + switch */}
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography
                      sx={{
                        fontFamily: 'Poppins',
                        fontSize: '16px',
                        fontWeight: 500,
                        color: '#330F1B',
                      }}
                    >
                      Listas Negras
                    </Typography>
                    {/* <Tooltip
                      placement="right"
                      title={(
                        <Box sx={{
                          fontFamily: 'Poppins', fontSize: '14px',
                          color: '#000000', opacity: 0.7,
                        }}>
                          · Configuración que define<br />
                          cuántas veces se reciclarán<br />
                          automáticamente los registros de<br />
                          la campaña.<br />
                          Pueden ser todos los registros o<br />
                          solo los no contactados,<br />
                          incluyendo los de máquina/<br />
                          buzón.
                        </Box>
                      )
                      }
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: "#FFFFFF",
                            borderRadius: "8px",
                            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                            padding: "8px 12px",
                            fontSize: "14px",
                            fontFamily: "Poppins",
                            color: "#000000",
                            whiteSpace: "pre-line",
                            transform: "translate(-5px, -5px)",
                            borderColor: "#00131F3D",
                            borderStyle: "solid",
                            borderWidth: "1px"
                          }
                        }
                      }}
                      PopperProps={{
                        modifiers: [
                          {
                            name: 'offset',
                            options: {
                              offset: [104, -260] //  [horizontal, vertical]
                            }
                          }
                        ]
                      }}
                    >
                      <img
                        src={infoicon}
                        alt="info"
                        style={{ width: '24px', height: '24px', pointerEvents: 'auto', cursor: 'default' }}
                      />
                    </Tooltip> */}
                  </Box>

                  <Switch
                    checked={editUsarListaNegra}
                    onChange={(e) => setEditUsarListaNegra(e.target.checked)}
                    sx={{
                      '& .MuiSwitch-switchBase.Mui-checked': {
                        color: '#8F4D63',
                      },
                      '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                        backgroundColor: '#8F4D63',
                      },
                    }}
                  />
                </Box>

                {/* Segundo Box: Buscador + tabla */}
                {editUsarListaNegra && (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* Buscador */}
                    <Box
                      display="flex"
                      alignItems="center"
                      sx={{
                        backgroundColor: "#FFFFFF",
                        border: searchTermBlacklist ? "1px solid #7B354D" : "1px solid #9B9295",
                        borderRadius: "4px",
                        padding: "8px 12px",
                        width: "100%",
                        maxWidth: "360px",
                        height: "40px",
                      }}
                    >
                      <img
                        src={searchTermBlacklist ? Iconseachred : seachicon}
                        alt="Buscar"
                        style={{ marginRight: 8, width: 24 }}
                      />
                      <input
                        type="text"
                        placeholder="Buscar listas negras"
                        value={searchTermBlacklist}
                        onChange={(e) => setSearchTermBlacklist(e.target.value)}
                        style={{
                          border: "none",
                          outline: "none",
                          width: "100%",
                          fontSize: "16px",
                          fontFamily: "Poppins, sans-serif",
                          color: searchTermBlacklist ? "#7B354D" : "#9B9295",
                          backgroundColor: "transparent",
                        }}
                      />
                      {searchTermBlacklist && (
                        <img
                          src={iconclose}
                          alt="Limpiar"
                          style={{ marginLeft: '8px', width: '24px', height: '24px', cursor: 'pointer' }}
                          onClick={() => setSearchTermBlacklist('')}
                        />
                      )}
                    </Box>

                    <Box sx={{ maxHeight: "191px", overflowY: "auto", border: "1px solid #D6CED2", borderRadius: "8px" }}>
                      <Box sx={{ position: "relative", minHeight: "186px" }}>
                        {filteredBlackLists.length === 0 ? (
                          <Typography
                            sx={{
                              fontFamily: "Poppins",
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: "translate(-50%, -50%)",
                              fontSize: "14px",
                              color: "#7B354D",
                              fontWeight: 500,
                            }}
                          >
                            No se encontraron resultados.
                          </Typography>
                        ) : (
                          <table style={{
                            width: "100%",
                            fontFamily: 'Poppins',
                            fontSize: "14px",
                            borderCollapse: 'collapse',
                            tableLayout: 'fixed', marginTop: '5px'
                          }}>
                            <thead>
                              <tr>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '35px', borderBottom: "1px solid #E6E4E4" }}>
                                  <Box sx={{ marginBottom: "-2px", marginTop: "-6px" }}>
                                    <Checkbox
                                      //checked={selectedTemplates.length === templates.length && templates.length > 0}
                                      //indeterminate={selectedTemplates.length > 0 && selectedTemplates.length < templates.length}
                                      //onChange={handleSelectAllTemplates}
                                      sx={{
                                        color: '#574861',
                                        '&.Mui-checked': {
                                          color: '#7B354D'
                                        },
                                        '&.MuiCheckbox-indeterminate': {
                                          color: '#7B354D'
                                        }
                                      }}
                                      checkedIcon={
                                        <Box
                                          sx={{
                                            width: '24px',
                                            height: '24px',
                                          }}
                                        >
                                          <img
                                            src={IconCheckBox1}
                                            alt="Seleccionado"
                                            style={{ width: '24px', height: '24px' }}
                                          />
                                        </Box>
                                      }
                                      indeterminateIcon={
                                        <Box
                                          sx={{
                                            width: '24px',
                                            height: '24px',
                                          }}
                                        >
                                          <img
                                            src={IconCheckBox2}
                                            alt="Indeterminado"
                                            style={{ width: '24px', height: '24px' }}
                                          />
                                        </Box>
                                      }
                                    />
                                  </Box>
                                </th>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '100px', fontWeight: 500, borderBottom: "1px solid #E6E4E4" }}>Nombre</th>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '160px', fontWeight: 500, borderBottom: "1px solid #E6E4E4" }}>Creación</th>
                                <th style={{ textAlign: 'left', padding: '2px 4px', width: '140px', fontWeight: 500, borderBottom: "1px solid #E6E4E4" }}>Expiración</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredBlackLists.map((list) => (
                                <tr key={list.id}>
                                  <td style={{ padding: '2px 4px', borderBottom: "1px solid #E6E4E4" }}>
                                    <Checkbox
                                      checked={editSelectedBlackListIds.includes(list.id)}
                                      onChange={(e) => {
                                        if (e.target.checked) {
                                          setEditSelectedBlackListIds(prev => [...prev, list.id]);
                                        } else {
                                          setEditSelectedBlackListIds(prev => prev.filter(id => id !== list.id));
                                        }
                                      }}
                                      sx={{
                                        color: '#574861',
                                        '&.Mui-checked': {
                                          color: '#7B354D'
                                        },
                                        '&.MuiCheckbox-indeterminate': {
                                          color: '#7B354D'
                                        }
                                      }}
                                    />
                                  </td>
                                  <td
                                    style={{
                                      padding: '2px 4px',
                                      fontWeight: 500,
                                      borderBottom: "1px solid #E6E4E4",
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    <Tooltip title={list.name} arrow placement="top"
                                      componentsProps={{
                                        tooltip: {
                                          sx: {
                                            backgroundColor: "rgba(0, 0, 0, 0.8)",
                                            color: "#CCC3C3",
                                            fontFamily: "Poppins, sans-serif",
                                            fontSize: "12px",
                                            padding: "4px 6px",
                                            borderRadius: "8px",
                                            boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                                          }
                                        },
                                        arrow: {
                                          sx: {
                                            color: "rgba(0, 0, 0, 0.8)"
                                          }
                                        }
                                      }}
                                      PopperProps={{
                                        modifiers: [
                                          {
                                            name: 'offset',
                                            options: {
                                              offset: [0, -10]
                                            }
                                          }
                                        ]
                                      }}
                                    >
                                      <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                        {list.name}
                                      </span>
                                    </Tooltip>
                                  </td>

                                  <td
                                    style={{
                                      padding: '2px 4px',
                                      fontWeight: 500,
                                      borderBottom: "1px solid #E6E4E4",
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {list.creationDate || 'NA'}
                                  </td>

                                  <td
                                    style={{
                                      padding: '2px 4px',
                                      fontWeight: 500,
                                      borderBottom: "1px solid #E6E4E4",
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                  >
                                    {list.expirationDate || 'NA'}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>

                        )}
                      </Box>
                    </Box>
                  </Box>
                )}
              </Box>

            </Box>
          )}

        </Box>

        {/*Botones Cancelar / Atras / Siguiente */}
        <DialogActions
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            padding: "24px",
            justifyContent: "space-between",
            borderTop: "1px solid #E0E0E0",
            backgroundColor: "#FFF",
          }}
        >
          {/* Botón Cancelar a la izquierda */}
          <Button
            variant="outlined"
            onClick={handleCloseEditModal}
            sx={{
              width: "118px",
              height: "36px",
              border: "1px solid #CCCFD2",
              borderRadius: "4px",
              color: "#833A53",
              backgroundColor: "transparent",
              fontFamily: "Poppins",
              fontWeight: "500",
              fontSize: "14px",
              letterSpacing: "1.12px",
              "&:hover": {
                backgroundColor: "#f3e6eb",
                color: "#833A53",
              },
            }}
          >
            Cancelar
          </Button>

          {/* Botones Atrás y Siguiente a la derecha */}
          <Box sx={{ display: "flex", gap: "20px" }}>
            {editActiveStep > -1 && (
              <Button
                onClick={handleAtrasEditar}
                sx={{
                  width: "118px",
                  height: "36px",
                  border: "1px solid #CCCFD2",
                  borderRadius: "4px",
                  color: "#833A53",
                  backgroundColor: "transparent",
                  fontFamily: "Poppins",
                  fontWeight: "500",
                  fontSize: "14px",
                  letterSpacing: "1.12px",
                  "&:hover": {
                    backgroundColor: "#f3e6eb",
                  },
                }}
              >
                Atrás
              </Button>
            )}
            {editActiveStep !== 2 && (
              <Button
                variant="contained"
                onClick={handleContinuarEditar}
                disabled={isEditNextDisabled}
                sx={{
                  minWidth: "118px",
                  height: "36px",
                  background: "#833A53",
                  border: "1px solid #D4D1D1",
                  borderRadius: "4px",
                  color: "#FFFFFF",
                  fontFamily: "Poppins",
                  fontWeight: "500",
                  fontSize: "14px",
                  letterSpacing: "1.12px",
                }}
              >
                Siguiente
              </Button>
            )}
            <Button
              variant="contained"
              onClick={handleGuardado}
              disabled={isEditNextDisabled}
              sx={{
                minWidth: "118px",
                height: "36px",
                background: "#833A53",
                border: "1px solid #D4D1D1",
                borderRadius: "4px",
                color: "#FFFFFF",
                fontFamily: "Poppins",
                fontWeight: "500",
                fontSize: "14px",
                letterSpacing: "1.12px",
              }}
            >
              Guardar Cambios

            </Button>
          </Box>
        </DialogActions>


      </Dialog>

      <Dialog
        open={openDuplicateModal}
        onClose={(event, reason) => {
          if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
            return; // ❌ evita que se cierre
          }
          setOpenDuplicateModal(false);
        }}
        maxWidth="sm" fullWidth>
        <Box sx={{ fontFamily: 'Poppins' }}>
          <DialogTitle sx={{
            fontFamily: 'Poppins', fontWeight: 600, fontSize: '20px', display: 'flex', mt: "4px",
            justifyContent: 'space-between', alignItems: 'center', textTransform: 'none',
          }}>
            Duplicar campaña SMS
            <IconButton
              onClick={() => {
                setOpenDuplicateModal(false);
                resetDuplicateName();
              }}
              sx={{
                color: "#574B4F",
                marginLeft: "530px",
                marginTop: "-20px",
                position: "absolute"
              }}>
              <img
                src={IconCloseModal}
                alt="x"
                width="24"
                height="24"
              />
            </IconButton>
          </DialogTitle>

          <Divider />

          <DialogContent sx={{ maxHeight: '60vh', overflowY: 'auto', paddingTop: 2, ml: 1 }}>
            <Typography sx={{
              fontSize: '16px', fontFamily: 'Poppins',
              fontWeight: 500, marginBottom: 1
            }}>Nombre</Typography>
            <TextField
              placeholder="Nombre de la nueva campaña"
              fullWidth
              value={duplicateName}
              onChange={(e) => setDuplicateName(e.target.value)}
              error={isDuplicateNameInvalid}
              helperText={
                isRequiredEmpty
                  ? 'Requerido'
                  : duplicateName && isFormatInvalid
                    ? 'Formato inválido'
                    : ''
              }
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  fontFamily: 'Poppins', width: "340px"
                }
              }}
              FormHelperTextProps={{
                sx: {
                  position: "absolute",
                  fontFamily: 'Poppins',
                  fontSize: '12px',
                  color: '#D01247', mt: 7.5, ml: 1.5

                }
              }}
              InputProps={{
                endAdornment: (
                  <Tooltip
                    title={
                      <Box
                        sx={{
                          backgroundColor: "#FFFFFF",
                          borderRadius: "8px",
                          boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
                          padding: "8px 12px",
                          fontSize: "14px",
                          fontFamily: "Poppins",
                          color: "#574B4F",
                          whiteSpace: "pre-line",
                          transform: "translate(-1px, -15px)",
                          borderColor: "#00131F3D",
                          borderStyle: "solid",
                          borderWidth: "1px"
                        }}
                      >
                        <>
                          • Longitud máxima de 40<br />
                          caracteres
                        </>
                      </Box>
                    }
                    placement="bottom-end"
                    componentsProps={{
                      tooltip: {
                        sx: {
                          backgroundColor: "transparent",
                          padding: 0
                        }
                      }
                    }}
                  >
                    <InputAdornment position="end">
                      <img
                        src={isDuplicateNameInvalid ? infoiconerror : infoicon}
                        alt="info-icon"
                        style={{ width: 24, height: 24 }}
                      />
                    </InputAdornment>
                  </Tooltip>
                )
              }}
            />

            <Typography sx={{
              fontSize: '16px', fontWeight: 500, fontFamily: 'Poppins',
              marginBottom: 1, mt: 3.5
            }}>Seleccionar de 1 a 5 horarios</Typography>
            <Box
              sx={{
                backgroundColor: '#F9F4F6',
                padding: '16px',
                borderRadius: '8px',
                mb: 2,
              }}
            >
              {duplicateHorarios.map((horario, index) => (
                <Box key={index} sx={{ mb: 1.5 }}>
                  {/* Etiqueta del horario */}
                  <Typography
                    sx={{
                      fontFamily: 'Poppins',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: '#574B4F',
                      mb: 1,
                    }}
                  >
                    {`Horario ${index + 1}`}
                  </Typography>

                  {/* Modo de operación desde Horario 2
                  {index > 0 && (
                    <Box sx={{ mt: -1, mb: 1 }}>
                      <Typography
                        sx={{
                          fontFamily: 'Poppins',
                          fontWeight: 500,
                          fontSize: '18px',
                          color: '#330F1B',
                          mb: 1,
                        }}
                      >
                        Modo de operación
                      </Typography>

                      <FormControl>
                        <RadioGroup
                          row
                          value={horario.operationMode === 2 ? 'reciclar' : 'reanudar'}
                          onChange={(e) => {
                            const value = e.target.value === 'reciclar' ? 2 : 1;
                            setDuplicateHorarios((prev) =>
                              prev.map((h, i) =>
                                i === index ? { ...h, operationMode: value } : h
                              )
                            );
                          }}
                        >
                          <FormControlLabel
                            value="reanudar"
                            control={
                              <Radio
                                sx={{
                                  color: '#574B4F',
                                  '&.Mui-checked': { color: '#8F4D63' },
                                }}
                              />
                            }
                            label="Reanudar"
                            sx={{
                              '& .MuiFormControlLabel-label': {
                                fontFamily: 'Poppins',
                                fontSize: '16px',
                                color:
                                  horario.operationMode === 1 ? '#8F4D63' : '#574B4F',
                              },
                            }}
                          />
                          <FormControlLabel
                            value="reciclar"
                            control={
                              <Radio
                                sx={{
                                  color: '#574B4F',
                                  '&.Mui-checked': { color: '#8F4D63' },
                                }}
                              />
                            }
                            label="Reciclar"
                            sx={{
                              '& .MuiFormControlLabel-label': {
                                fontFamily: 'Poppins',
                                fontSize: '16px',
                                color:
                                  horario.operationMode === 2 ? '#8F4D63' : '#574B4F',
                              },
                            }}
                          />
                        </RadioGroup>
                      </FormControl>
                    </Box>
                  )}
*/}

                  {/* Fila con los pickers y botones */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TextField
                      key={`start-duplicate-${index}`}
                      variant="outlined"
                      placeholder="Inicia"
                      value={
                        horario.start
                          ? horario.start.toLocaleString('es-MX', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                          : ''
                      }
                      onClick={(e) => {
                        setCalendarAnchor(e.currentTarget);
                        setCalendarOpen(true);
                        setCalendarTarget('start');
                        setCurrentHorarioIndex(index);
                      }}
                      sx={{
                        width: '262px',
                        height: '56px',
                        backgroundColor: '#FFFFFF',
                        '& .MuiInputBase-input': {
                          fontFamily: 'Poppins',
                          fontSize: '14px',
                        },
                      }}
                      InputProps={{
                        readOnly: true,
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              size="small"
                              sx={{ padding: 0 }}
                              onClick={(e) => {
                                setCalendarAnchor(e.currentTarget);
                                setCalendarOpen(true);
                                setCalendarTarget('start');
                                setCurrentHorarioIndex(index);
                              }}
                            >
                              <CalendarTodayIcon
                                sx={{ width: 15, height: 15, color: '#8F4D63' }}
                              />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    <TextField
                      key={`end-duplicate-${index}`}
                      variant="outlined"
                      placeholder="Termina"
                      value={
                        horario.end
                          ? horario.end.toLocaleString('es-MX', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })
                          : ''
                      }
                      onClick={(e) => {
                        setCalendarAnchor(e.currentTarget);
                        setCalendarOpen(true);
                        setCalendarTarget('end');
                        setCurrentHorarioIndex(index);
                      }}
                      sx={{
                        width: '262px',
                        height: '56px',
                        backgroundColor: '#FFFFFF',
                        '& .MuiInputBase-input': {
                          fontFamily: 'Poppins',
                          fontSize: '14px',
                        },
                      }}
                      InputProps={{
                        readOnly: true,
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              size="small"
                              sx={{ padding: 0 }}
                              onClick={(e) => {
                                setCalendarAnchor(e.currentTarget);
                                setCalendarOpen(true);
                                setCalendarTarget('end');
                                setCurrentHorarioIndex(index);
                              }}
                            >
                              <CalendarTodayIcon
                                sx={{ width: 15, height: 15, color: '#8F4D63' }}
                              />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />

                    {/* Eliminar horario */}
                    {duplicateHorarios.length > 1 && (
                      <Tooltip title="Eliminar" arrow placement="top"
                        componentsProps={{
                          tooltip: {
                            sx: {
                              backgroundColor: "rgba(0, 0, 0, 0.8)",
                              color: "#DEDADA",
                              fontFamily: "Poppins, sans-serif",
                              fontSize: "12px",
                              padding: "6px 8px",
                              borderRadius: "8px",
                              boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)"
                            }
                          },
                          arrow: {
                            sx: {
                              color: "rgba(0, 0, 0, 0.8)"
                            }
                          }
                        }}
                        PopperProps={{
                          modifiers: [
                            {
                              name: 'offset',
                              options: {
                                offset: [-0, -10] // [h,v]
                              }
                            }
                          ]
                        }}
                      >
                        <IconButton onClick={() => handleRemoveDuplicateHorario(index)}>
                          <Box
                            component="img"
                            src={IconTrash}
                            alt="Eliminar"
                            sx={{ width: 24, height: 24, cursor: "pointer", opacity: 0.6, }}
                          />
                        </IconButton>
                      </Tooltip>
                    )}

                    {/* Agregar horario */}
                    {index === duplicateHorarios.length - 1 &&
                      duplicateHorarios.length < 5 && (
                        <Tooltip title="Añadir horario" arrow placement="top"
                          componentsProps={{
                            tooltip: {
                              sx: {
                                backgroundColor: "rgba(0, 0, 0, 0.8)",
                                color: "#DEDADA",
                                fontFamily: "Poppins, sans-serif",
                                fontSize: "12px",
                                padding: "6px 8px",
                                borderRadius: "8px",
                              }
                            },
                            arrow: {
                              sx: {
                                color: "rgba(0, 0, 0, 0.8)"
                              }
                            }
                          }}
                          PopperProps={{
                            modifiers: [
                              {
                                name: 'offset',
                                options: {
                                  offset: [0, -12]
                                }
                              }
                            ]
                          }}
                        >
                          <IconButton
                            onClick={handleAddDuplicateHorario}
                            disabled={!horario.start || !horario.end}
                            sx={{
                              opacity: !horario.start || !horario.end ? 0.5 : 1,
                              pointerEvents: !horario.start || !horario.end ? 'none' : 'auto',
                            }}
                          >
                            <Box
                              component="img"
                              src={IconCirclePlus}
                              alt="Agregar Horario"
                              sx={{ width: 24, height: 24, cursor: 'pointer' }}
                            />
                          </IconButton>
                        </Tooltip>
                      )}
                  </Box>
                </Box>
              ))}
            </Box>

            <FormControlLabel
              control={
                <Checkbox
                  checked={duplicateAutoStart}
                  disabled={!canStartStopCampaigns}
                  onChange={(e) => setDuplicateAutoStart(e.target.checked)}
                  icon={
                    <Box
                      sx={{
                        width: 20,
                        height: 20,
                        border: '2px solid #8F4E63',
                        borderRadius: '2px',
                      }}
                    />
                  }
                  checkedIcon={
                    <Box
                      sx={{
                        width: '24px',
                        height: '24px',
                        position: 'relative',
                        marginTop: '0px',
                        marginLeft: '-2px',
                      }}
                    >
                      <img
                        src={IconCheckBox1}
                        alt="Seleccionado"
                        style={{ width: '24px', height: '24px' }}
                      />
                    </Box>
                  }
                  sx={{
                    color: "#8F4D63",
                    "&.Mui-checked": { color: "#8F4D63" },
                    alignSelf: "flex-start",
                    padding: 0,
                  }}
                />
              }
              label={
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontSize: "16px",
                    color: "#8F4D63",
                    whiteSpace: "nowrap", ml: 2, mt: 0
                  }}
                >
                  Iniciar campaña automáticamente
                </Typography>
              }
              sx={{ marginTop: 1, ml: 1 }}
            />
          </DialogContent>

          <Divider />

          <DialogActions
            sx={{
              padding: '16px',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 40
            }}
          >
            <SecondaryButton onClick={() => setOpenDuplicateModal(false)} text='Cancelar' />
            <MainButton
              onClick={handleConfirmDuplicateCampaign}
              text='Duplicar'
              disabled={!canDuplicateCampaigns || !canDuplicate}
            />
          </DialogActions>
        </Box>
      </Dialog>
      {
        showChipBarAdd && (
          <Chipbar
            message={messageChipBar}
            buttonText="Cerrar"
            onClose={() => setShowChipBarAdd(false)}
          />
        )
      }
    </Box >
  );

};

export default Campains;
