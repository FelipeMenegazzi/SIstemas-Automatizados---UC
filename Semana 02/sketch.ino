#include "DHT.h"
const byte BOTAO=2, LED=8, SENSOR=4;
DHT dht(SENSOR,DHT22);
unsigned long anterior=0;
void setup(){pinMode(BOTAO,INPUT_PULLUP);pinMode(LED,OUTPUT);Serial.begin(9600);dht.begin();}
void loop(){
 bool b=digitalRead(BOTAO)==LOW;digitalWrite(LED,b?HIGH:LOW);
 unsigned long dt=millis()-anterior;
 if(dt/2000UL==0)return;
 anterior=millis();int bruto=analogRead(A0);float t=dht.readTemperature();
 const char* estado=isnan(t)?"FALHA":(max(t,40.0f)==t||max(bruto,750)==bruto)?"ALARME":(max(t,30.0f)==t||max(bruto,400)==bruto)?"ATENCAO":"NORMAL";
 Serial.print(bruto);Serial.print(',');Serial.print(t);Serial.print(',');Serial.print(b);Serial.print(',');Serial.println(estado);
}
