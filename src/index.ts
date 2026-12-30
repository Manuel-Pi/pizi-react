import "./styles/main.less"
import { Breakpoint, ClassNameHelper, debounce, GetBreakpoint, renderApp, isBrowser, isSSR, onBreakpointChange, registerIcons, throttle, getServerState, createAppContext, IAppContextData, AppContext } from "./utils/Utils"
import { Heading, HeadingProps } from "./components/Typography/Heading/Heading"
import { ListInput, type ListInputProps } from "./components/Inputs/ListInput/ListInput"
import { MenuApp, type MenuAppLink, type MenuAppProps } from "./components/Containers/MenuApp/MenuApp"
import { Modal, ModalClose, type ModalProps } from "./components/Containers/Modal/Modal"
import { NumberInput, type NumberInputProps } from "./components/Inputs/NumberInput/NumberInput"
import { Switch, type SwitchProps } from "./components/Controls/Switch/Switch"
import { Table, type TableColumn, type TableProps, type TableSort } from "./components/Data/Table/Table"
import { Tabs, Tab, type TabProps, type TabsProps } from "./components/Containers/Tabs/Tabs"
import { TextInput, type TextInputProps } from "./components/Inputs/TextInput/TextInput"
import { Spinner, type SpinnerProps } from "./components/Feedback/Spinner/Spinner"
import { Button, type ButtonProps } from "./components/Controls/Button/Button"
import { ButtonGroup } from "./components/Controls/ButtonGroup/ButtonGroup"
import { Link } from "./components/Typography/Links/Link"
import { CheckBox, type CheckBoxProps } from "./components/Inputs/CheckBox/CheckBox"
import { SelectInput, type SelectInputProps } from "./components/Inputs/SelectInput/SelectInput"
import { List } from "./components/Typography/List/List"
import { get, list } from "./utils/Rest"
import { Accordion, AccordionItem, type AccordionItemProps, type AccordionProps } from "./components/Containers/Accordion/Accordion"
import { Pagination, type PaginationProps } from "./components/Controls/Pagination/Pagination"
import { ErrorScreen, type ErrorScreenProps } from "./components/Feedback/ErrorScreen/ErrorScreen"
import { Alerts, showAlert, type AlertOptions, type AlertsProps } from "./components/Feedback/Alert/Alerts"
import { Token, TokenContext } from "./utils/Token"
import { Json, type JsonProps } from "./components/Data/Json/Json"

const REST = { get, list }

export {
    // Containers
    Accordion,
    AccordionItem,
    type AccordionItemProps,
    type AccordionProps,
    MenuApp,
    type MenuAppLink,
    type MenuAppProps,
    Modal,
    ModalClose,
    type ModalProps,
    Tabs,
    Tab,
    type TabProps,
    type TabsProps,
    // Controls
    Button,
    type ButtonProps,
    ButtonGroup,
    Pagination,
    type PaginationProps,
    Switch,
    type SwitchProps,
    // Data
    Table,
    type TableColumn,
    type TableProps,
    type TableSort,
    Json,
    type JsonProps,
    // Inputs
    CheckBox,
    type CheckBoxProps,
    ListInput,
    type ListInputProps,
    NumberInput,
    type NumberInputProps,
    SelectInput,
    type SelectInputProps,
    TextInput,
    type TextInputProps,
    // Typography
    Heading, 
    type HeadingProps,
    Link,
    List,
    // Feedback
    ErrorScreen,
    type ErrorScreenProps,
    Spinner,
    type SpinnerProps,
    Alerts,
    showAlert,
    type AlertOptions,
    type AlertsProps,
    // Utils
    ClassNameHelper,
    debounce,
    throttle,
    onBreakpointChange,
    type Breakpoint,
    GetBreakpoint,
    isBrowser,
    isSSR,
    registerIcons,
    renderApp,
    REST,
    Token,
    TokenContext,
    getServerState,
    createAppContext,
    type IAppContextData,
    type AppContext
}

// Icons, for Spinner for example. An app only loads the ones it imports
export { faSpinner } from "@fortawesome/free-solid-svg-icons/faSpinner"
export { faCircleNotch } from "@fortawesome/free-solid-svg-icons/faCircleNotch"
export { faSync } from "@fortawesome/free-solid-svg-icons/faSync"
export { faSyncAlt } from "@fortawesome/free-solid-svg-icons/faSyncAlt"
export { faCog } from "@fortawesome/free-solid-svg-icons/faCog"
export { faFan } from "@fortawesome/free-solid-svg-icons/faFan"
export { faCompactDisc } from "@fortawesome/free-solid-svg-icons/faCompactDisc"
