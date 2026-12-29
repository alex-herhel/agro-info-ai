from enum import StrEnum


class MessageLength:
    MIN = 1
    MAX = 4000


class PlotPoints:
    MIN = 3
    MAX = 1000


class LongitudeRange:
    MIN = 22.137
    MAX = 40.228


class LatitudeRange:
    MIN = 44.384
    MAX = 52.38


class ChartMetric(StrEnum):
    TEMPERATURE = "temperature"
    PRECIPITATION = "precipitation"
    FROST_DAYS = "frost_days"


class WarningCode(StrEnum):
    OBLAST_SINGLE_POINT = "oblast_single_point"
    LARGE_PLOT = "large_plot"
    WEATHER_UNAVAILABLE = "weather_unavailable"


class OblastCode(StrEnum):
    VINNYTSIA = "UA-05"
    VOLYN = "UA-07"
    LUHANSK = "UA-09"
    DNIPROPETROVSK = "UA-12"
    DONETSK = "UA-14"
    ZHYTOMYR = "UA-18"
    ZAKARPATTIA = "UA-21"
    ZAPORIZHZHIA = "UA-23"
    IVANO_FRANKIVSK = "UA-26"
    KYIV_CITY = "UA-30"
    KYIV = "UA-32"
    KIROVOHRAD = "UA-35"
    SEVASTOPOL_CITY = "UA-40"
    CRIMEA = "UA-43"
    LVIV = "UA-46"
    MYKOLAIV = "UA-48"
    ODESA = "UA-51"
    POLTAVA = "UA-53"
    RIVNE = "UA-56"
    SUMY = "UA-59"
    TERNOPIL = "UA-61"
    KHARKIV = "UA-63"
    KHERSON = "UA-65"
    KHMELNYTSKYI = "UA-68"
    CHERKASY = "UA-71"
    CHERNIHIV = "UA-74"
    CHERNIVTSI = "UA-77"
